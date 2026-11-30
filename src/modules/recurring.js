import {
  FREQUENCY_LABELS,
  addRecurring,
  getBudgetUsage,
  getRecurringTotals,
  getState,
  populateCategorySelect,
  registerRecurringNow,
  subscribe,
  toggleRecurring,
} from "./store.js";
import { notifyBudgetCrossing } from "./alerts.js";
import { openDialog, toast } from "./ui.js";
import { escapeHtml, formatDay, formatMoney, parseAmount, todayISO } from "./utils.js";

function render() {
  const list = document.getElementById("recurring-list");
  if (!list) return;

  const items = [...getState().recurring].sort((a, b) => a.nextDate.localeCompare(b.nextDate));
  const totals = getRecurringTotals();

  const expenseNode = document.getElementById("recurring-total");
  const incomeNode = document.getElementById("recurring-income");
  const countNode = document.getElementById("recurring-count");

  if (expenseNode) expenseNode.textContent = formatMoney(totals.expense);
  if (incomeNode) incomeNode.textContent = formatMoney(totals.income);
  if (countNode) {
    const active = items.filter((item) => item.active).length;
    countNode.textContent = `${active} de ${items.length} activos`;
  }

  if (!items.length) {
    list.innerHTML =
      '<li class="recurring recurring--empty">No hay gastos recurrentes todavía.</li>';
    return;
  }

  const today = todayISO();

  list.innerHTML = items
    .map((item) => {
      const isIncome = item.type === "income";
      const isDue = item.active && item.nextDate <= today;

      return `
        <li class="recurring ${item.active ? "" : "is-paused"}">
          <span class="recurring__icon recurring__icon--${isIncome ? "income" : "expense"}" aria-hidden="true">
            <svg class="icon" viewBox="0 0 24 24"><use href="#icon-repeat"></use></svg>
          </span>

          <div class="recurring__body">
            <p class="recurring__concept">
              ${escapeHtml(item.concept)}
              <span class="recurring__type">${isIncome ? "Ingreso" : "Gasto"}</span>
            </p>
            <p class="recurring__meta">
              ${FREQUENCY_LABELS[item.frequency] || "Mensual"} ·
              ${
                item.active
                  ? isDue
                    ? "Pendiente de registrar"
                    : `Próximo ${formatDay(item.nextDate)}`
                  : "Pausado"
              }
            </p>
          </div>

          <p class="recurring__amount recurring__amount--${isIncome ? "income" : "expense"}">
            ${isIncome ? "+" : "−"}${formatMoney(item.amount)}
          </p>

          <label class="switch">
            <input
              type="checkbox"
              data-recurring-toggle="${item.id}"
              aria-label="${item.active ? "Pausar" : "Activar"} ${escapeHtml(item.concept)}"
              ${item.active ? "checked" : ""}
            >
            <span class="switch__track" aria-hidden="true"></span>
          </label>

          <button
            class="btn btn--tiny btn--outline"
            type="button"
            data-recurring-register="${item.id}"
            ${item.active ? "" : "disabled"}
          >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-check"></use></svg>
            Registrar
          </button>
        </li>`;
    })
    .join("");
}

function initList() {
  const list = document.getElementById("recurring-list");
  if (!list) return;

  list.addEventListener("change", (event) => {
    const toggle = event.target.closest("[data-recurring-toggle]");
    if (!toggle) return;

    toggleRecurring(toggle.dataset.recurringToggle, toggle.checked);

    const item = getState().recurring.find((entry) => entry.id === toggle.dataset.recurringToggle);
    if (item) {
      toast(`${item.concept}: automatización ${toggle.checked ? "activada" : "pausada"}.`, {
        tone: toggle.checked ? "success" : "default",
      });
    }
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-recurring-register]");
    if (!button) return;

    const item = getState().recurring.find(
      (entry) => entry.id === button.dataset.recurringRegister
    );
    if (!item) return;

    const before = item.type === "expense" ? getBudgetUsage(item.category).ratio : 0;
    const movement = registerRecurringNow(item.id);
    if (!movement) return;

    if (item.type === "expense") notifyBudgetCrossing(item.category, before);

    toast(`${movement.concept} registrado · ${formatMoney(movement.amount)}`, { tone: "success" });
  });
}

function initDialog() {
  const open = document.getElementById("add-recurring-button");
  const dialog = document.getElementById("recurring-dialog");
  const form = document.getElementById("recurring-form");
  if (!open || !dialog || !form) return;

  const concept = document.getElementById("recurring-concept");
  const amount = document.getElementById("recurring-amount");
  const type = document.getElementById("recurring-type");
  const category = document.getElementById("recurring-category");
  const frequency = document.getElementById("recurring-frequency");
  const date = document.getElementById("recurring-date");
  const error = document.getElementById("recurring-error");

  const syncCategories = () => {
    populateCategorySelect(
      category,
      type.value === "income" ? "income" : "expense",
      category.value
    );
  };

  type.addEventListener("change", syncCategories);

  open.addEventListener("click", () => {
    form.reset();
    type.value = "expense";
    frequency.value = "monthly";
    date.value = todayISO();
    error.hidden = true;
    syncCategories();
    openDialog(dialog);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = concept.value.trim();
    const parsed = parseAmount(amount.value);

    if (!name) {
      error.textContent = "Escribe un concepto para el recurrente.";
      error.hidden = false;
      concept.focus();
      return;
    }

    if (!Number.isFinite(parsed) || parsed <= 0) {
      error.textContent = "Introduce un importe mayor que 0.";
      error.hidden = false;
      amount.focus();
      return;
    }

    if (!date.value) {
      error.textContent = "Elige la próxima fecha.";
      error.hidden = false;
      date.focus();
      return;
    }

    error.hidden = true;
    addRecurring({
      concept: name,
      type: type.value,
      amount: parsed,
      category: category.value,
      frequency: frequency.value,
      nextDate: date.value,
    });

    dialog.close();
    toast(`Recurrente «${name}» creado.`, { tone: "success" });
  });
}

export function initRecurring() {
  render();
  initList();
  initDialog();
  subscribe(render);
}
