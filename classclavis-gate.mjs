import { establishClassClavisSession, installClassClavisFetch } from "./classclavis-session.mjs?v=20261204-v1.39.0";

const gate = document.querySelector("#classclavis-access-gate");
const title = document.querySelector("#classclavis-access-title");
const message = document.querySelector("#classclavis-access-message");
const local = ["localhost", "127.0.0.1"].includes(location.hostname);

try {
  if (!local) {
    const session = await establishClassClavisSession();
    installClassClavisFetch(session, window);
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
