import { prefersReducedMotion } from "./ui.js";

const VIEW_LABELS = {
  resumen: "Resumen",
  registro: "Registro",
  presupuestos: "Presupuestos",
  recurrentes: "Recurrentes",
  informes: "Informes",
  tickets: "Tickets",
};

const MOBILE_QUERY = "(max-width: 60em)";

let app = null;
let burger = null;
let scrim = null;
let activeTransition = null;
let navigationToken = 0;

function isMobile() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function setBurgerState(open) {
  if (!burger) return;
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  burger.title = open ? "Cerrar menú" : "Abrir menú";
}

export function closeDrawer() {
  if (!app) return;
  app.classList.remove("is-drawer-open");
  if (scrim) scrim.hidden = true;
  setBurgerState(!app.classList.contains("is-drawer-collapsed"));
}

export function openDrawer() {
  if (!app) return;
  if (isMobile()) {
    app.classList.add("is-drawer-open");
    if (scrim) scrim.hidden = false;
  } else {
    app.classList.remove("is-drawer-collapsed");
  }
  setBurgerState(true);
}

export function toggleDrawer() {
  if (!app) return;

  if (isMobile()) {
    const open = !app.classList.contains("is-drawer-open");
    if (open) openDrawer();
    else closeDrawer();
    return;
  }

  const collapsed = !app.classList.contains("is-drawer-collapsed");
  app.classList.toggle("is-drawer-collapsed", collapsed);
  setBurgerState(!collapsed);
}

function focusAfterNavigation(target, selector) {
  const node = selector ? document.querySelector(selector) : target.querySelector(".view__title");
  if (!node || target.hidden) return;
  if (!selector) node.setAttribute("tabindex", "-1");
  node.focus({ preventScroll: true });
}

export function navigateTo(
  viewId,
  { focusHeading = true, focusSelector = null, animate = true } = {}
) {
  const target = document.querySelector(`[data-view-panel="${viewId}"]`);
  if (!target || !VIEW_LABELS[viewId]) return false;

  const token = ++navigationToken;
  const shouldFocus = focusHeading || Boolean(focusSelector);
  const commit = () => {
    document.querySelectorAll("[data-view-panel]").forEach((panel) => {
      panel.hidden = panel !== target;
    });

    document.querySelectorAll("[data-view]").forEach((link) => {
      if (link.dataset.view === viewId) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const crumb = document.getElementById("topbar-crumb");
    if (crumb) crumb.textContent = VIEW_LABELS[viewId];

    window.history.replaceState(null, "", `#${viewId}`);
    closeDrawer();
    document.dispatchEvent(new CustomEvent("gilito:view-change", { detail: { view: viewId } }));
  };

  const canAnimate =
    animate &&
    typeof document.startViewTransition === "function" &&
    !prefersReducedMotion() &&
    document.visibilityState === "visible";

  if (!canAnimate) {
    commit();
    if (shouldFocus) focusAfterNavigation(target, focusSelector);
    return true;
  }

  activeTransition?.skipTransition();
  const transition = document.startViewTransition(commit);
  activeTransition = transition;
  transition.finished
    .catch(() => {})
    .finally(() => {
      if (activeTransition === transition) activeTransition = null;
      if (token === navigationToken && shouldFocus) focusAfterNavigation(target, focusSelector);
    });

  return true;
}

function trapFocus(event) {
  if (!app || !app.classList.contains("is-drawer-open")) return;
  if (event.key !== "Tab") return;

  const focusable = [...document.querySelectorAll("#drawer button, #drawer a[href]")].filter(
    (node) => !node.disabled && node.offsetParent !== null
  );
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable.at(-1);

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function initNavigation() {
  app = document.getElementById("app");
  burger = document.getElementById("menu-button");
  scrim = document.getElementById("drawer-scrim");
  if (!app || !burger) return;

  document.querySelectorAll("[data-view]").forEach((link) => {
    link.addEventListener("click", () => navigateTo(link.dataset.view));
  });

  burger.addEventListener("click", toggleDrawer);
  scrim?.addEventListener("click", closeDrawer);
  window.matchMedia(MOBILE_QUERY).addEventListener("change", closeDrawer);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && app.classList.contains("is-drawer-open")) {
      closeDrawer();
      burger.focus();
      return;
    }
    trapFocus(event);
  });

  const initial = window.location.hash.slice(1);
  if (!navigateTo(initial, { focusHeading: false, animate: false })) {
    navigateTo("resumen", { focusHeading: false, animate: false });
  }

  setBurgerState(
    !app.classList.contains("is-drawer-collapsed") && !app.classList.contains("is-drawer-open")
  );
}
