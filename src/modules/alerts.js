import {
  FREQUENCY_LABELS,
  getBudgetStatuses,
  getBudgetUsage,
  getState,
  subscribe,
} from "./store.js";
import { addDays, escapeHtml, formatDay, formatMoney, formatPercent, todayISO } from "./utils.js";
import { toast } from "./ui.js";

const SEVERITY_ORDER = { over: 0, near: 1, info: 2 };

export function getAlerts(reference = new Date()) {
  const today = todayISO();
  const alerts = [];

  for (const budget of getBudgetStatuses(reference)) {
    if (budget.status === "over") {
      alerts.push({
        id: `budget-over-${budget.category.id}`,
        severity: "over",
        title: `Presupuesto de ${budget.category.name} superado`,
        detail: `${formatMoney(budget.spent)} de ${formatMoney(budget.limit)} · ${formatPercent(budget.ratio)}`,
        icon: "alert",
      });
    } else if (budget.status === "near") {
      alerts.push({
        id: `budget-near-${budget.category.id}`,
        severity: "near",
        title: `${budget.category.name}: ${formatPercent(budget.ratio)} del presupuesto`,
        detail: `Te quedan ${formatMoney(budget.remaining)} de ${formatMoney(budget.limit)}`,
        icon: "target",
      });
    }
  }

  const limitDate = addDays(today, 7);

  for (const item of getState().recurring) {
    if (!item.active) continue;
    if (item.nextDate < today || item.nextDate > limitDate) continue;

    const when = item.nextDate === today ? "hoy" : `el ${formatDay(item.nextDate)}`;
    const isIncome = item.type === "income";
    alerts.push({
      id: `bill-${item.id}`,
      severity: "info",
      title: isIncome ? `${item.concept} se registra ${when}` : `${item.concept} vence ${when}`,
      detail: `${formatMoney(item.amount)} · ${FREQUENCY_LABELS[item.frequency] || "Mensual"}`,
      icon: isIncome ? "wallet" : "calendar",
    });
  }

  return alerts.sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
}

function renderAlerts() {
  const list = document.getElementById("alerts-list");
  const counter = document.getElementById("alerts-count");
  if (!list) return;

  const alerts = getAlerts();

  if (counter) {
    counter.textContent = String(alerts.length);
    counter.setAttribute(
      "aria-label",
      `${alerts.length} ${alerts.length === 1 ? "aviso" : "avisos"}`
    );
  }

  if (!alerts.length) {
    list.innerHTML = `
      <li class="alert alert--empty">
        <svg class="alert__icon icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-check"></use></svg>
        <div>
          <p class="alert__title">Todo bajo control</p>
          <p class="alert__detail">Sin avisos por ahora.</p>
        </div>
      </li>`;
    return;
  }

  list.innerHTML = alerts
    .map(
      (alert) => `
        <li class="alert alert--${alert.severity}">
          <svg class="alert__icon icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-${alert.icon}"></use></svg>
          <div class="alert__body">
            <p class="alert__title">${escapeHtml(alert.title)}</p>
            <p class="alert__detail">${escapeHtml(alert.detail)}</p>
          </div>
        </li>`
    )
    .join("");
}

export function notifyBudgetCrossing(categoryId, beforeRatio) {
  const usage = getBudgetUsage(categoryId);
  if (!usage.limit) return;

  const threshold = getState().settings.alertThreshold;

  if (beforeRatio < 1 && usage.ratio >= 1) {
    toast(`Has superado el presupuesto de ${usage.category.name}.`, { tone: "danger" });
    return;
  }

  if (beforeRatio < threshold && usage.ratio >= threshold) {
    toast(`${usage.category.name} está al ${formatPercent(usage.ratio)} de su presupuesto.`, {
      tone: "warn",
    });
  }
}

export function initAlerts() {
  renderAlerts();
  subscribe(renderAlerts);
}
