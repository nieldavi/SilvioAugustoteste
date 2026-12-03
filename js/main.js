import { initWhatsApp } from "./whatsapp.js";
import { initMenu, initFaq } from "./navigation.js";
import { initPromotion } from "./promotion.js";
import { initAnimations } from "./animations.js";
import { CONFIG } from "./config.js";

/** Cada módulo é isolado: a falha de um não impede os demais. */
function safe(name, fn) {
  try {
    fn();
  } catch (error) {
    console.error(`[CSA] Falha ao iniciar ${name}:`, error);
  }
}

function initFooterYear() {
  const year = new Intl.DateTimeFormat("pt-BR", { year: "numeric", timeZone: CONFIG.timezone }).format(new Date());
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = year;
  });
}

safe("WhatsApp", initWhatsApp);
safe("menu", initMenu);
safe("FAQ", initFaq);
safe("campanha", initPromotion);
safe("ano do rodapé", initFooterYear);
safe("animações", initAnimations);
