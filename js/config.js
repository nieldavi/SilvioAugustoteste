/**
 * Configuração central editável do site (RF17).
 *
 * ATENÇÃO — dados duplicados: os textos visíveis da campanha (barra, seção) e o número do WhatsApp
 * também existem no index.html (href de fallback sem JS e textos). Ao alterar percentual, datas ou
 * número, atualize também o index.html. Os links wa.me são regerados a partir deste arquivo.
 *
 * Datas interpretadas em America/Fortaleza (UTC-03:00, sem horário de verão):
 * início inclusivo e fim exclusivo. O JS controla apenas a apresentação (RN05).
 */
export const CONFIG = Object.freeze({
  whatsapp: Object.freeze({
    number: "5584997086213",
    baseUrl: "https://wa.me/",
    messages: Object.freeze({
      general: "Olá! Conheci o CSA pelo site e gostaria de receber mais informações.",
      // {nome} é substituído pelo nome do curso ou serviço
      offer: "Olá! Conheci o CSA pelo site e gostaria de receber mais informações sobre {nome}.",
      campaignActive:
        "Olá! Conheci a promoção de matrículas 2027 pelo site do CSA e gostaria de receber informações sobre o desconto de 20%.",
      campaignFuture:
        "Olá! Conheci o CSA pelo site e gostaria de receber informações sobre a campanha de matrículas 2027.",
    }),
  }),

  campaign: Object.freeze({
    enabled: true, // false oculta toda a campanha, independentemente da data
    percent: 20,
    year: 2027,
    start: "2026-12-05T00:00:00-03:00", // inclusivo
    end: "2026-12-24T00:00:00-03:00", // exclusivo (último dia ativo: 23/12/2026)
  }),

  timezone: "America/Fortaleza",
});
