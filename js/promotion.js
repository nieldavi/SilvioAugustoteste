import { CONFIG } from "./config.js";

const MAX_TIMER = 2 ** 31 - 1;

/**
 * Estado da campanha para um instante: "futura" | "ativa" | "encerrada" | "desativada".
 * Intervalo [start, end): início inclusivo, fim exclusivo (RN04).
 */
export function getPromoState(now = new Date(), campaign = CONFIG.campaign) {
  if (!campaign.enabled) return "desativada";
  const start = Date.parse(campaign.start);
  const end = Date.parse(campaign.end);
  const t = now instanceof Date ? now.getTime() : Number(now);
  if (Number.isNaN(start) || Number.isNaN(end) || Number.isNaN(t) || end <= start) return "desativada";
  if (t < start) return "futura";
  if (t < end) return "ativa";
  return "encerrada";
}

/** Aplica o estado à interface: só altera visibilidade (RN05). Sem JS, tudo permanece oculto. */
export function applyPromotion(now = new Date(), root = document) {
  const state = getPromoState(now);
  const bar = root.getElementById ? root.getElementById("promo-bar") : root.querySelector("#promo-bar");
  const section = root.getElementById ? root.getElementById("promocao") : root.querySelector("#promocao");

  (root.documentElement || root.ownerDocument?.documentElement)?.setAttribute("data-promo", state);

  if (bar) bar.hidden = state !== "ativa"; // barra somente na vigência
  if (section) {
    section.hidden = state !== "futura" && state !== "ativa";
    section.querySelectorAll("[data-promo-state]").forEach((block) => {
      block.hidden = block.dataset.promoState !== state;
    });
  }
  return state;
}

/** Aplica agora e reavalia na próxima virada de estado (sem reiniciar artificialmente) e ao voltar à aba. */
export function initPromotion() {
  let timer;
  const run = () => {
    clearTimeout(timer);
    const now = new Date();
    applyPromotion(now);
    const next = [CONFIG.campaign.start, CONFIG.campaign.end]
      .map((iso) => Date.parse(iso))
      .filter((ts) => ts > now.getTime())
      .sort((a, b) => a - b)[0];
    if (next) timer = setTimeout(run, Math.min(next - now.getTime() + 50, MAX_TIMER));
  };
  run();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) run();
  });
}
