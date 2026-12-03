// Testes de lógica pura. Execução: node tests/unit.mjs
import assert from "node:assert/strict";
import { getPromoState } from "../js/promotion.js";
import { buildWhatsAppUrl, getMessage } from "../js/whatsapp.js";
import { CONFIG } from "../js/config.js";

const cases = [
  ["2026-12-04T12:00:00-03:00", "futura"],
  ["2026-12-04T23:59:59.999-03:00", "futura"],
  ["2026-12-05T00:00:00-03:00", "ativa"], // início inclusivo
  ["2026-12-05T03:00:00Z", "ativa"], // mesmo instante em UTC
  ["2026-12-04T02:59:59Z", "futura"],
  ["2026-12-23T23:59:59.999-03:00", "ativa"], // último instante
  ["2026-12-24T00:00:00-03:00", "encerrada"], // fim exclusivo
  ["2026-12-24T02:59:59Z", "ativa"], // 23/12 23:59:59 em Fortaleza
  ["2026-12-24T03:00:00Z", "encerrada"],
  ["2027-01-10T00:00:00-03:00", "encerrada"],
];
for (const [iso, expected] of cases) assert.equal(getPromoState(new Date(iso)), expected, iso);
assert.equal(getPromoState(new Date("2026-12-10T00:00:00-03:00"), { ...CONFIG.campaign, enabled: false }), "desativada");
assert.equal(getPromoState(new Date("2026-12-10T00:00:00-03:00"), { ...CONFIG.campaign, start: "invalida" }), "desativada");

const url = buildWhatsAppUrl(getMessage("oferta", "Português e Gramática"));
assert.equal(
  decodeURIComponent(url.split("?text=")[1]),
  "Olá! Conheci o CSA pelo site e gostaria de receber mais informações sobre Português e Gramática."
);
assert.ok(url.startsWith("https://wa.me/5584997086213?text="));
assert.equal(getMessage("geral"), "Olá! Conheci o CSA pelo site e gostaria de receber mais informações.");
assert.equal(getMessage("campanha-ativa"), "Olá! Conheci a promoção de matrículas 2027 pelo site do CSA e gostaria de receber informações sobre o desconto de 20%.");
assert.equal(getMessage("desconhecido"), null);
console.log(`OK: ${cases.length + 2} cenários de campanha + mensagens WhatsApp`);
