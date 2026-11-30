import { initStore } from "./modules/store.js";
import { initCursor, initDialogs, toast } from "./modules/ui.js";
import { initNavigation } from "./modules/navigation.js";
import { initMovements } from "./modules/movements.js";
import { initAlerts } from "./modules/alerts.js";
import { initBudgets } from "./modules/budgets.js";
import { initRecurring } from "./modules/recurring.js";
import { initCharts } from "./modules/charts.js";
import { initOcr } from "./modules/ocr.js";
import { initExport } from "./modules/export.js";
import { initSettings } from "./modules/settings.js";
import { initPwa } from "./modules/pwa.js";
import { formatMoney } from "./modules/utils.js";

const due = initStore();

initNavigation();
initDialogs();
initCursor();

initMovements();
initAlerts();
initBudgets();
initRecurring();
initCharts();
initOcr();
initExport();
initSettings();
initPwa();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
  });
}

if (due.length) {
  const names = due.map((movement) => `${movement.concept} (${formatMoney(movement.amount)})`);
  toast(
    due.length === 1
      ? `Registro automático: ${names[0]}.`
      : `Registros automáticos: ${names.join(", ")}.`,
    { tone: "success", duration: 7000 }
  );
}
