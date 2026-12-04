import { establishClassClavisSession, installClassClavisFetch, requestLicensedApplicationLaunch } from "./classclavis-session.mjs?v=20261204-v1.40.1";

const MINIMUM_VALIDATION_MS = 900;

function validationScreen(appName, iconUrl) {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Validando seu acesso</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#f4f6f8;color:#17243d;font:16px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.card{width:min(520px,100%);padding:38px;text-align:center;background:#fff;border:1px solid #dce3eb;border-radius:20px;box-shadow:0 18px 50px rgba(23,36,61,.12)}img{width:72px;height:72px;margin-bottom:18px}.spinner{width:34px;height:34px;margin:24px auto 0;border:4px solid #dce3eb;border-top-color:#c94d32;border-radius:50%;animation:spin .8s linear infinite}h1{margin:0 0 10px;font-size:28px}p{margin:0;color:#5d6b82}@keyframes spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spinner{animation-duration:1.6s}}</style></head><body><main class="card"><img src="${iconUrl}" alt=""><h1>Validando seu acesso…</h1><p>Confirmando sua licença do ${appName} no ClassClavis.</p><div class="spinner" aria-hidden="true"></div></main></body></html>`;
}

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
  popup.document.write(validationScreen("ClassAcervo", "https://rgbittencourt.github.io/classatrium/assets/apps/classacervo-icone.svg"));
  popup.document.close();
  const minimumVisibility = new Promise((resolve) => setTimeout(resolve, MINIMUM_VALIDATION_MS));
  try {
    const [authorizedUrl] = await Promise.all([
      requestLicensedApplicationLaunch(window.CLASSCLAVIS_SESSION, "classacervo"),
      minimumVisibility
    ]);
    popup.location.replace(authorizedUrl);
  }
  catch (error) {
    popup.close();
    window.alert(error?.message === "application_not_licensed" ? "Sua licença não inclui o ClassAcervo. Solicite essa ferramenta ao responsável pelas licenças no ClassClavis." : "Não foi possível validar o acesso ao ClassAcervo. Entre novamente pelo ClassAtrium e tente outra vez.");
  }
}, true);
