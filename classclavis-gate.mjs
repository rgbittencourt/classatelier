import { establishClassClavisSession, installClassClavisFetch, requestLicensedApplicationLaunch } from "./classclavis-session.mjs?v=20261204-v1.39.2";

const gate = document.querySelector("#classclavis-access-gate");
const title = document.querySelector("#classclavis-access-title");
const message = document.querySelector("#classclavis-access-message");
const local = ["localhost", "127.0.0.1"].includes(location.hostname);

try {
  if (!local) {
    const session = await establishClassClavisSession();
    installClassClavisFetch(session, window);
    window.CLASSCLAVIS_SESSION = session;
  }
  gate?.remove();
  document.body.classList.remove("classclavis-pending");
} catch (error) {
  document.body.classList.add("classclavis-denied");
  if (title) title.textContent = "Licença necessária para usar o ClassAtelier";
  if (message) message.textContent = error?.message === "application_not_licensed"
    ? "Sua licença do ClassAtelier foi revogada ou encerrada."
    : "O endereço direto não libera o editor. Entre pelo ClassAtrium para confirmar sua identidade e sua licença.";
}

document.addEventListener("click", async (event) => {
  const link = event.target.closest?.("a[href]");
  if (!link || new URL(link.href, location.href).hostname !== "rgbittencourt.github.io" || !new URL(link.href, location.href).pathname.startsWith("/classacervo")) return;
  event.preventDefault();
  const popup = window.open("about:blank", link.target || "_blank");
  if (!popup) return window.alert("O navegador bloqueou a nova aba. Libere pop-ups e tente novamente.");
  popup.document.write('<!doctype html><meta charset="utf-8"><title>Validando acesso</title><style>body{font:16px system-ui;display:grid;place-items:center;min-height:90vh;color:#17243d}</style><p>Validando seu acesso ao ClassAcervo…</p>');
  try { popup.location.replace(await requestLicensedApplicationLaunch(window.CLASSCLAVIS_SESSION, "classacervo")); }
  catch (error) {
    popup.close();
    window.alert(error?.message === "application_not_licensed" ? "Sua licença não inclui o ClassAcervo. Solicite essa ferramenta ao responsável pelas licenças no ClassClavis." : "Não foi possível validar o acesso ao ClassAcervo. Entre novamente pelo ClassAtrium e tente outra vez.");
  }
}, true);
