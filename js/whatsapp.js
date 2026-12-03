import { CONFIG } from "./config.js";

const { number, baseUrl, messages } = CONFIG.whatsapp;

/** Monta o link wa.me com a mensagem codificada (RF15). */
export function buildWhatsAppUrl(message) {
  return `${baseUrl}${number}?text=${encodeURIComponent(message)}`;
}

/** Mensagem conforme o tipo de link (data-wa) e o nome da oferta, quando houver. */
export function getMessage(kind, name = "") {
  switch (kind) {
    case "geral":
      return messages.general;
    case "oferta":
      return name ? messages.offer.replace("{nome}", name) : messages.general;
    case "campanha-ativa":
      return messages.campaignActive;
    case "campanha-futura":
      return messages.campaignFuture;
    default:
      return null;
  }
}

/** Regera o href de todos os links [data-wa]. O href estático do HTML permanece como fallback sem JS. */
export function initWhatsApp(root = document) {
  const links = root.querySelectorAll("a[data-wa]");
  links.forEach((link) => {
    const message = getMessage(link.dataset.wa, link.dataset.waNome);
    if (message) link.href = buildWhatsAppUrl(message);
  });
  return links.length;
}
