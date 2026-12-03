const DESKTOP_QUERY = "(min-width: 1024px)";

/** Menu móvel (RF02): toque, teclado, aria-expanded, fecha ao selecionar, com Escape e ao clicar fora. */
export function initMenu(root = document) {
  const toggle = root.querySelector(".menu-toggle");
  const nav = root.getElementById ? root.getElementById("menu-principal") : root.querySelector("#menu-principal");
  if (!toggle || !nav) return false;

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.hidden = false;
  setOpen(false);

  toggle.addEventListener("click", () => setOpen(!isOpen()));

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  root.addEventListener("click", (event) => {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });

  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", () => setOpen(false));
  return true;
}

/** FAQ (RF10): details/summary nativo; aprimoramento para manter um item aberto por vez. */
export function initFaq(root = document) {
  const items = [...root.querySelectorAll(".faq__item")];
  items.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
  return items.length;
}
