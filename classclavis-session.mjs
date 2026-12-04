const SESSION_KEY = "classatelier.classclavisSession";
const EXPECTED_APP = "classatelier";
const EXPECTED_CAPABILITY = "app.launch";
const OFFICIAL_CLASSCLAVIS_HOST = "classclavis-homologacao.rogerio-bittencourt-1a9.workers.dev";
const CLASSAUTHOR_HOST = "classauthor.vercel.app";

function readStoredSession(localStorage, sessionStorage) {
  for (const storage of [localStorage, sessionStorage]) {
    try {
      const value = JSON.parse(storage?.getItem(SESSION_KEY) || "null");
      if (value) return value;
    } catch {}
  }
  return null;
}

function clearStoredSession(localStorage, sessionStorage) {
  try { localStorage?.removeItem(SESSION_KEY); } catch {}
  try { sessionStorage?.removeItem(SESSION_KEY); } catch {}
}

function storeSession(session, localStorage, sessionStorage) {
  clearStoredSession(localStorage, sessionStorage);
  const storage = session.permanent ? localStorage : sessionStorage;
  storage?.setItem(SESSION_KEY, JSON.stringify(session));
}

export function importClassClavisLaunch(location = globalThis.location, history = globalThis.history) {
  const params = new URLSearchParams(String(location.hash || "").replace(/^#/, ""));
  const apiBase = params.get("clavis");
  const grant = params.get("grant");
  if (!apiBase && !grant) return null;
  if (!apiBase || !grant) throw new Error("incomplete_classclavis_authorization");
  const parsed = new URL(apiBase);
  const local = parsed.protocol === "http:" && ["127.0.0.1", "localhost"].includes(parsed.hostname);
  const official = parsed.protocol === "https:" && parsed.hostname === OFFICIAL_CLASSCLAVIS_HOST && parsed.pathname === "/api/v1";
  if (!official && !local) throw new Error("invalid_classclavis_url");
  history?.replaceState(null, "", `${location.pathname}${location.search}`);
  return { apiBase: parsed.href.replace(/\/$/, ""), grant };
}

export async function exchangeClassClavisLaunch(connection, fetchImpl = globalThis.fetch) {
  if (!connection?.apiBase || !connection?.grant) throw new Error("classclavis_authorization_missing");
  const response = await fetchImpl(`${connection.apiBase}/application-sessions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${connection.grant}`, "Content-Type": "application/json" },
    body: "{}"
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.app !== EXPECTED_APP || !result.capabilities?.includes(EXPECTED_CAPABILITY) || !result.sessionToken) {
    throw new Error(result.error || "classatelier_authorization_denied");
  }
  return { apiBase: connection.apiBase, sessionToken: result.sessionToken, expiresAt: result.expiresAt, permanent: result.permanent === true };
}

export async function verifyClassClavisSession(session, fetchImpl = globalThis.fetch, now = Date.now()) {
  if (!session?.apiBase || !session?.sessionToken) throw new Error("classclavis_session_missing");
  if (session.expiresAt && Date.parse(session.expiresAt) <= now) throw new Error("classclavis_session_expired");
  const response = await fetchImpl(`${session.apiBase}/application-sessions/verify`, {
    method: "POST",
    headers: { Authorization: `Bearer ${session.sessionToken}`, "Content-Type": "application/json" },
    body: "{}"
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.valid || result.app !== EXPECTED_APP || !result.capabilities?.includes(EXPECTED_CAPABILITY)) {
    throw new Error(result.error || "classatelier_session_denied");
  }
  return session;
}

export async function requestLicensedApplicationLaunch(session, app, fetchImpl = globalThis.fetch) {
  if (!session?.apiBase || !session?.sessionToken) throw new Error("classclavis_session_missing");
  const response = await fetchImpl(`${session.apiBase}/application-launches`, {
    method: "POST",
    headers: { Authorization: `Bearer ${session.sessionToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ app, capability: "app.launch" })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.allowed || !result.launchUrl || !result.grantToken) throw new Error(result.reason || result.error || "application_launch_denied");
  const hash = new URLSearchParams({ clavis: session.apiBase, grant: result.grantToken });
  return `${result.launchUrl.replace(/#.*$/, "")}#${hash}`;
}

export async function establishClassClavisSession({
  location = globalThis.location,
  history = globalThis.history,
  localStorage = globalThis.localStorage,
  sessionStorage = globalThis.sessionStorage,
  fetchImpl = globalThis.fetch,
  now = Date.now()
} = {}) {
  const launch = importClassClavisLaunch(location, history);
  let session = launch ? await exchangeClassClavisLaunch(launch, fetchImpl) : readStoredSession(localStorage, sessionStorage);
  if (launch) storeSession(session, localStorage, sessionStorage);
  try { return await verifyClassClavisSession(session, fetchImpl, now); }
  catch (error) { clearStoredSession(localStorage, sessionStorage); throw error; }
}

export function installClassClavisFetch(session, target = globalThis) {
  const nativeFetch = target.fetch.bind(target);
  target.fetch = function classClavisFetch(input, init = {}) {
    const url = new URL(typeof input === "string" ? input : input.url, target.location?.href || "http://localhost/");
    if (url.hostname !== CLASSAUTHOR_HOST || url.pathname === "/api/health") return nativeFetch(input, init);
    const headers = new Headers(init.headers || (typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined));
    headers.set("x-classclavis-session", session.sessionToken);
    return nativeFetch(input, { ...init, headers });
  };
}
