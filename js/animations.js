const TARGETS = ".section__header, .card, .about__media, .about__content, .differentials, .faq, .cta-final__inner, .contact, .indicators";
const CLEANUP_MS = 900;

/** Revelação discreta ao rolar (RF18). Não aplica nada com movimento reduzido ou sem IntersectionObserver. */
export function initAnimations(root = document) {
  if (!("IntersectionObserver" in window)) return 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;

  const elements = [...root.querySelectorAll(TARGETS)];
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        el.classList.add("is-visible");
        // Remove as classes ao final para não interferir nos estados de hover dos componentes.
        setTimeout(() => el.classList.remove("reveal", "is-visible"), CLEANUP_MS);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );

  elements.forEach((el) => {
    const index = [...(el.parentElement?.children || [])].indexOf(el);
    el.style.setProperty("--reveal-delay", `${Math.min(Math.max(index, 0), 4) * 70}ms`);
    el.classList.add("reveal");
    observer.observe(el);
  });
  return elements.length;
}
