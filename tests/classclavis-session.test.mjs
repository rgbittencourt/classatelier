import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { establishClassClavisSession, importClassClavisLaunch, installClassClavisFetch, requestLicensedApplicationLaunch } from "../classclavis-session.mjs";

function memoryStorage() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
}

test("a marca mostrada durante a validacao existe no caminho publicado", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const source = html.match(/classclavis-access-card[\s\S]*?<img src="([^"]+)"/)?.[1];
  assert.equal(source, "assets/classatelier-mark.svg");
  assert.equal(existsSync(new URL(`../${source}`, import.meta.url)), true);
});

test("remove a concessao curta da URL assim que ela e importada", () => {
  let cleanUrl = "";
  const launch = importClassClavisLaunch(
    { hash: "#clavis=http%3A%2F%2Flocalhost%3A4174%2Fapi%2Fv1&grant=curta", pathname: "/classatelier/", search: "?tema=aula" },
    { replaceState: (_state, _title, url) => { cleanUrl = url; } }
  );
  assert.deepEqual(launch, { apiBase: "http://localhost:4174/api/v1", grant: "curta" });
  assert.equal(cleanUrl, "/classatelier/?tema=aula");
});

test("sessao permanente do proprietario fica no armazenamento permanente", async () => {
  const localStorage = memoryStorage();
  const sessionStorage = memoryStorage();
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    if (url.endsWith("/application-sessions")) return new Response(JSON.stringify({ app: "classatelier", capabilities: ["app.launch"], sessionToken: "sessao", expiresAt: "9999-12-31T23:59:59.999Z", permanent: true }), { status: 201 });
    return new Response(JSON.stringify({ valid: true, app: "classatelier", capabilities: ["app.launch"] }), { status: 200 });
  };
  const session = await establishClassClavisSession({
    location: { hash: "#clavis=http%3A%2F%2Flocalhost%3A4174%2Fapi%2Fv1&grant=curta", pathname: "/", search: "" },
    history: { replaceState() {} }, localStorage, sessionStorage, fetchImpl
  });
  assert.equal(session.permanent, true);
  assert.match(localStorage.getItem("classatelier.classclavisSession"), /sessao/);
  assert.equal(sessionStorage.getItem("classatelier.classclavisSession"), null);
  assert.deepEqual(calls, ["http://localhost:4174/api/v1/application-sessions", "http://localhost:4174/api/v1/application-sessions/verify"]);
});

test("sessao comum fica somente na aba", async () => {
  const localStorage = memoryStorage();
  const sessionStorage = memoryStorage();
  const fetchImpl = async (url) => url.endsWith("/application-sessions")
    ? new Response(JSON.stringify({ app: "classatelier", capabilities: ["app.launch"], sessionToken: "temporaria", expiresAt: "2099-01-01T00:00:00Z", permanent: false }), { status: 201 })
    : new Response(JSON.stringify({ valid: true, app: "classatelier", capabilities: ["app.launch"] }), { status: 200 });
  await establishClassClavisSession({ location: { hash: "#clavis=http%3A%2F%2Flocalhost%3A4174%2Fapi%2Fv1&grant=curta", pathname: "/", search: "" }, history: { replaceState() {} }, localStorage, sessionStorage, fetchImpl });
  assert.equal(localStorage.getItem("classatelier.classclavisSession"), null);
  assert.match(sessionStorage.getItem("classatelier.classclavisSession"), /temporaria/);
});

test("requisicoes ao backend do ClassAuthor levam a sessao do Atelier", async () => {
  let observed;
  const target = {
    location: { href: "https://rgbittencourt.github.io/classatelier/" },
    fetch: async (input, init) => { observed = { input, init }; return new Response("{}"); }
  };
  installClassClavisFetch({ sessionToken: "sessao-atelier" }, target);
  await target.fetch("https://classauthor.vercel.app/api/generate", { method: "POST", headers: { "Content-Type": "application/json" } });
  assert.equal(new Headers(observed.init.headers).get("x-classclavis-session"), "sessao-atelier");
});

test("atalho pede ao ClassClavis uma concessao para o aplicativo de destino", async () => {
  let request;
  const url = await requestLicensedApplicationLaunch({ apiBase: "https://clavis.example/api/v1", sessionToken: "sessao-atelier" }, "classacervo", async (input, init) => {
    request = { input, init };
    return new Response(JSON.stringify({ allowed: true, launchUrl: "https://rgbittencourt.github.io/classacervo/", grantToken: "curta" }));
  });
  assert.equal(request.input, "https://clavis.example/api/v1/application-launches");
  assert.equal(request.init.headers.Authorization, "Bearer sessao-atelier");
  assert.match(url, /^https:\/\/rgbittencourt\.github\.io\/classacervo\/#clavis=/);
  assert.match(url, /grant=curta/);
});
