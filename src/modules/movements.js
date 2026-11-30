import {
  addCategory,
  addMovement,
  getBudgetUsage,
  getCategory,
  getMonthMovements,
  getTotals,
  populateCategorySelect,
  removeMovement,
  restoreMovement,
  subscribe,
} from "./store.js";
import { notifyBudgetCrossing } from "./alerts.js";
import { navigateTo } from "./navigation.js";
import { animateNumber, openDialog, toast } from "./ui.js";
import {
  capitalize,
  escapeHtml,
  formatDay,
  formatInputNumber,
  formatMoney,
  formatPercent,
  parseAmount,
  todayISO,
} from "./utils.js";

const INCOME_HINT =
  /(ingreso|ingresé|ingrese|cobré|cobre|nómina|nomina|sueldo|me han pagado|recibí|recibi)/i;

const CATEGORY_HINTS = [
  {
    id: "food",
    words: [
      "café",
      "cafe",
      "restaurante",
      "comida",
      "supermercado",
      "pan",
      "pizza",
      "cena",
      "desayuno",
      "mercado",
      "domicilio",
      "takeaway",
      "fruta",
      "compra",
    ],
  },
  {
    id: "transport",
    words: [
      "metro",
      "bus",
      "taxi",
      "gasolina",
      "transporte",
      "parking",
      "aparcamiento",
      "tren",
      "gasoil",
      "uber",
    ],
  },
  {
    id: "leisure",
    words: ["cine", "bar", "concierto", "ocio", "cerveza", "teatro", "fiesta", "juego", "museo"],
  },
  {
    id: "home",
    words: ["alquiler", "luz", "agua", "gas", "internet", "casa", "hogar", "muebles", "limpieza"],
  },
  {
    id: "health",
    words: ["farmacia", "médico", "medico", "fisio", "gimnasio", "salud", "dentista", "seguro"],
  },
  {
    id: "subscriptions",
    words: [
      "spotify",
      "netflix",
      "suscripción",
      "suscripcion",
      "hbo",
      "disney",
      "prime",
      "música",
      "musica",
    ],
  },
];

const STOP_WORDS =
  /\b(apunta|añade|anade|anota|registra|gasto|gasté|gaste|pagué|pague|ingreso|ingresé|ingrese|he|compré|compre|de|por|euros?|€)\b/gi;

let newestId = null;
let voiceState = null;
let pendingSource = "manual";
let currentStep = 1;

const TOTAL_STEPS = 3;

function getType(form) {
  return form.elements["movement-type"].value === "income" ? "income" : "expense";
}

function setError(message, field) {
  const box = document.getElementById("movement-error");
  if (!box) return;

  box.textContent = message;
  box.hidden = false;

  document.querySelectorAll("#movement-form .is-invalid").forEach((node) => {
    node.classList.remove("is-invalid");
  });

  const group = field?.closest(".field, .segmented");
  if (group) {
    group.classList.remove("is-invalid");
    void group.offsetWidth;
    group.classList.add("is-invalid");
  }

  field?.focus();
}

function clearError() {
  const box = document.getElementById("movement-error");
  if (!box) return;
  box.hidden = true;
  box.textContent = "";
  document.querySelectorAll("#movement-form .is-invalid").forEach((node) => {
    node.classList.remove("is-invalid");
  });
}

function updateReview() {
  const type = getType(document.getElementById("movement-form"));
  const concept = document.getElementById("movement-concept")?.value.trim();
  const amount = parseAmount(document.getElementById("movement-amount")?.value || "");
  const date = document.getElementById("movement-date")?.value;

  const values = {
    "review-concept": concept || "—",
    "review-amount": Number.isFinite(amount) && amount > 0 ? formatMoney(amount) : "—",
    "review-date": date ? formatDay(date) : "—",
    "review-type": type === "income" ? "Ingreso" : "Gasto",
  };

  for (const [id, value] of Object.entries(values)) {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  }
}

function goToStep(step) {
  const form = document.getElementById("movement-form");
  if (!form) return;

  currentStep = Math.min(TOTAL_STEPS, Math.max(1, step));

  form.querySelectorAll("[data-step]").forEach((node) => {
    node.hidden = Number(node.dataset.step) !== currentStep;
  });

  form.querySelectorAll("[data-step-indicator]").forEach((node) => {
    const index = Number(node.dataset.stepIndicator);
    node.classList.toggle("is-current", index === currentStep);
    node.classList.toggle("is-done", index < currentStep);
    if (index === currentStep) node.setAttribute("aria-current", "step");
    else node.removeAttribute("aria-current");
  });

  const back = document.getElementById("wizard-back");
  const next = document.getElementById("wizard-next");
  const submit = document.getElementById("wizard-submit");

  if (back) back.hidden = currentStep === 1;
  if (next) next.hidden = currentStep === TOTAL_STEPS;
  if (submit) submit.hidden = currentStep !== TOTAL_STEPS;

  clearError();
  if (currentStep === TOTAL_STEPS) updateReview();
}

function validateStep(step) {
  if (step === 1) {
    const concept = document.getElementById("movement-concept");
    if (!concept.value.trim()) {
      setError("Escribe un concepto para el movimiento.", concept);
      return false;
    }
  }

  if (step === 2) {
    const amount = document.getElementById("movement-amount");
    const date = document.getElementById("movement-date");
    const parsed = parseAmount(amount.value);

    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError("Introduce un importe mayor que 0.", amount);
      return false;
    }

    if (!date.value) {
      setError("Elige una fecha para el movimiento.", date);
      return false;
    }
  }

  if (step === 3) {
    const category = document.getElementById("movement-category");
    if (!category.value) {
      setError("Elige una categoría.", category);
      return false;
    }
  }

  return true;
}

function renderSummary() {
  const movements = getMonthMovements();
  const totals = getTotals(movements);

  const income = document.getElementById("summary-income");
  const expense = document.getElementById("summary-expense");
  const balance = document.getElementById("summary-balance");
  const meter = document.getElementById("summary-meter");
  const note = document.getElementById("summary-note");

  animateNumber(income, totals.income);
  animateNumber(expense, totals.expense);
  animateNumber(balance, totals.balance);

  const ratio = totals.income > 0 ? totals.expense / totals.income : 0;
  if (meter) meter.style.width = `${Math.min(100, ratio * 100)}%`;

  if (!note) return;

  if (totals.income <= 0) {
    note.textContent = "Sin ingresos este mes. Añade uno para ver qué parte has gastado.";
  } else if (totals.balance < 0) {
    note.textContent = `Has gastado ${formatMoney(Math.abs(totals.balance))} más de lo que has ingresado.`;
  } else {
    note.textContent = `Has gastado el ${formatPercent(ratio)} de tus ingresos. Te queda el ${formatPercent(1 - ratio)}.`;
  }
}

function renderList() {
  const list = document.getElementById("movement-list");
  if (!list) return;

  const movements = getMonthMovements().sort((a, b) => b.date.localeCompare(a.date));

  if (!movements.length) {
    list.innerHTML = `
      <li class="movement movement--empty">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-receipt"></use></svg>
        <p>Todavía no hay movimientos este mes.</p>
      </li>`;
    return;
  }

  list.innerHTML = movements
    .map((movement) => {
      const category = getCategory(movement.category);
      const isIncome = movement.type === "income";
      const sourceTag =
        movement.source === "recurring"
          ? '<span class="movement__tag">Auto</span>'
          : movement.source === "ocr"
            ? '<span class="movement__tag">Ticket</span>'
            : "";

      return `
        <li class="movement" data-movement-id="${movement.id}">
          <span class="movement__icon movement__icon--${isIncome ? "income" : "expense"}" aria-hidden="true">
            <svg class="icon" viewBox="0 0 24 24"><use href="#icon-${isIncome ? "arrow-down-left" : "arrow-up-right"}"></use></svg>
          </span>
          <div class="movement__body">
            <p class="movement__concept">${escapeHtml(movement.concept)}</p>
            <p class="movement__meta">
              <span class="cat-dot cat--${category.color}" aria-hidden="true"></span>
              ${escapeHtml(category.name)} · ${formatDay(movement.date)} ${sourceTag}
            </p>
          </div>
          <p class="movement__amount movement__amount--${isIncome ? "income" : "expense"}">
            ${isIncome ? "+" : "−"}${formatMoney(movement.amount)}
          </p>
          <button
            class="movement__delete"
            type="button"
            data-delete="${movement.id}"
            aria-label="Eliminar ${escapeHtml(movement.concept)}"
            title="Eliminar movimiento"
          >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-trash"></use></svg>
          </button>
        </li>`;
    })
    .join("");

  if (newestId) {
    const node = list.querySelector(`[data-movement-id="${newestId}"]`);
    node?.classList.add("is-new");
    newestId = null;
  }
}

function render() {
  renderSummary();
  renderList();
}

/* ------------------------------------------------------------------ */
/* Dictado                                                             */
/* ------------------------------------------------------------------ */

function parseVoice(transcript) {
  const text = transcript.toLowerCase().replace(/\s+/g, " ").trim();
  const type = INCOME_HINT.test(text) ? "income" : "expense";
  const numbers = [...text.matchAll(/(\d+(?:[.,]\d{1,2})?)/g)];
  const amount = numbers.length ? parseAmount(numbers.at(-1)[1]) : NaN;

  let concept = text
    .replace(/\d+(?:[.,]\d{1,2})?/g, " ")
    .replace(STOP_WORDS, " ")
    .replace(/\s+/g, " ")
    .trim();

  concept = capitalize(concept);

  let category = null;
  for (const hint of CATEGORY_HINTS) {
    if (hint.words.some((word) => text.includes(word))) {
      category = hint.id;
      break;
    }
  }

  if (type === "income") {
    category = /(nómina|nomina|sueldo)/.test(text) ? "salary" : "extras";
  }

  return { type, amount, concept, category };
}

function setVoiceStatus(message) {
  const status = document.getElementById("voice-status");
  if (status) status.textContent = message;
}

function initVoice() {
  const button = document.getElementById("voice-button");
  if (!button) return;

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!Recognition) {
    button.addEventListener("click", () => {
      setVoiceStatus(
        "El dictado no está disponible en este navegador. Prueba en Chrome, Edge o Safari."
      );
      toast("Este navegador no permite dictado por voz.", { tone: "warn" });
    });
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "es-ES";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  voiceState = { listening: false, recognition };

  const stop = () => {
    voiceState.listening = false;
    button.classList.remove("is-listening");
    button.setAttribute("aria-pressed", "false");
  };

  recognition.addEventListener("start", () => {
    voiceState.listening = true;
    button.classList.add("is-listening");
    button.setAttribute("aria-pressed", "true");
    setVoiceStatus("Escuchando… habla con naturalidad.");
  });

  recognition.addEventListener("result", (event) => {
    const transcript = event.results[0][0].transcript;
    const form = document.getElementById("movement-form");
    const conceptInput = document.getElementById("movement-concept");
    const amountInput = document.getElementById("movement-amount");
    const dateInput = document.getElementById("movement-date");
    const categorySelect = document.getElementById("movement-category");

    const parsed = parseVoice(transcript);
    pendingSource = "manual";

    const typeRadio = form.querySelector(`input[name="movement-type"][value="${parsed.type}"]`);
    if (typeRadio) {
      typeRadio.checked = true;
      updateTypeOptions();
    }

    if (parsed.concept) conceptInput.value = parsed.concept;
    if (Number.isFinite(parsed.amount) && parsed.amount > 0) {
      amountInput.value = formatInputNumber(parsed.amount);
    }
    dateInput.value = todayISO();

    if (parsed.category) {
      categorySelect.value = parsed.category;
    }

    clearError();

    if (Number.isFinite(parsed.amount) && parsed.amount > 0) {
      setVoiceStatus(
        `He entendido «${parsed.concept || "movimiento"}» por ${formatMoney(parsed.amount)}. Revisa y pulsa Añadir.`
      );
      amountInput.focus();
    } else {
      setVoiceStatus(`He entendido «${parsed.concept || "movimiento"}». ¿Qué importe?`);
      amountInput.focus();
    }
  });

  recognition.addEventListener("error", (event) => {
    stop();

    const messages = {
      "not-allowed": "Permiso de micrófono denegado. Actívalo en el navegador para dictar.",
      "no-speech": "No he oído nada. Prueba otra vez.",
      "audio-capture": "No encuentro un micrófono disponible.",
      network: "El dictado necesita conexión en este navegador.",
    };

    setVoiceStatus(messages[event.error] || "No se pudo completar el dictado.");
  });

  recognition.addEventListener("end", () => {
    stop();
  });

  button.addEventListener("click", () => {
    if (voiceState.listening) {
      recognition.stop();
      return;
    }

    try {
      recognition.start();
    } catch {
      setVoiceStatus("El dictado ya está en marcha.");
    }
  });
}

/* ------------------------------------------------------------------ */
/* Categorías                                                          */
/* ------------------------------------------------------------------ */

function updateTypeOptions() {
  const form = document.getElementById("movement-form");
  const select = document.getElementById("movement-category");
  const label = document.getElementById("movement-submit-label");
  const type = getType(form);

  populateCategorySelect(select, type, select.value);
  if (label) label.textContent = type === "income" ? "Añadir ingreso" : "Añadir gasto";
  if (currentStep === TOTAL_STEPS) updateReview();
}

function initCategoryDialog() {
  const open = document.getElementById("new-category-button");
  const dialog = document.getElementById("category-dialog");
  const form = document.getElementById("category-form");
  const name = document.getElementById("category-name");
  const error = document.getElementById("category-error");
  if (!open || !dialog || !form) return;

  open.addEventListener("click", () => {
    form.reset();
    error.hidden = true;
    openDialog(dialog);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const kind = form.elements["category-kind"].value === "income" ? "income" : "expense";
    const clean = name.value.trim();

    if (!clean) {
      error.textContent = "Escribe un nombre para la categoría.";
      error.hidden = false;
      name.focus();
      return;
    }

    const category = addCategory(clean, kind);

    if (!category) {
      error.textContent = "Ya existe una categoría con ese nombre.";
      error.hidden = false;
      name.focus();
      return;
    }

    error.hidden = true;
    dialog.close();

    const typeRadio = document.querySelector(
      `#movement-form input[name="movement-type"][value="${kind}"]`
    );
    if (typeRadio) typeRadio.checked = true;
    updateTypeOptions();
    document.getElementById("movement-category").value = category.id;

    toast(`Categoría «${category.name}» creada.`, { tone: "success" });
  });
}

/* ------------------------------------------------------------------ */
/* Formulario                                                          */
/* ------------------------------------------------------------------ */

export function prefillMovement({
  type = "expense",
  concept = "",
  amount = 0,
  category = "",
  date = todayISO(),
  source = "ocr",
}) {
  const form = document.getElementById("movement-form");
  if (!form) return;

  pendingSource = source;

  const typeRadio = form.querySelector(`input[name="movement-type"][value="${type}"]`);
  if (typeRadio) typeRadio.checked = true;
  updateTypeOptions();

  document.getElementById("movement-concept").value = concept;
  document.getElementById("movement-amount").value = Number.isFinite(amount)
    ? formatInputNumber(amount)
    : "";
  document.getElementById("movement-date").value = date;
  if (category) document.getElementById("movement-category").value = category;

  clearError();
  setVoiceStatus("Datos del ticket cargados. Revisa y pulsa Añadir.");

  goToStep(TOTAL_STEPS);
  navigateTo("registro", { focusSelector: "#movement-category" });
  toast("Ticket leído. Datos listos para revisar.", { tone: "success" });
}

function initForm() {
  const form = document.getElementById("movement-form");
  if (!form) return;

  const concept = document.getElementById("movement-concept");
  const amount = document.getElementById("movement-amount");
  const date = document.getElementById("movement-date");
  const category = document.getElementById("movement-category");

  date.value = todayISO();
  updateTypeOptions();
  goToStep(1);

  document.getElementById("wizard-next")?.addEventListener("click", () => {
    if (!validateStep(currentStep)) return;
    goToStep(currentStep + 1);
  });

  document.getElementById("wizard-back")?.addEventListener("click", () => {
    goToStep(currentStep - 1);
  });

  document.getElementById("new-movement-button")?.addEventListener("click", () => {
    goToStep(1);
    navigateTo("registro", { focusSelector: "#movement-concept" });
  });

  form.querySelectorAll('input[name="movement-type"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      pendingSource = "manual";
      updateTypeOptions();
      clearError();
    });
  });

  [concept, amount, category, date].forEach((field) => {
    field.addEventListener("input", clearError);
    field.addEventListener("change", clearError);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const type = getType(form);
    const name = concept.value.trim();
    const parsed = parseAmount(amount.value);
    const categoryId = category.value;
    const day = date.value || todayISO();

    if (!name) {
      setError("Escribe un concepto para el movimiento.", concept);
      return;
    }

    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError("Introduce un importe mayor que 0.", amount);
      return;
    }

    if (!categoryId) {
      setError("Elige una categoría.", category);
      return;
    }

    clearError();

    const before = type === "expense" ? getBudgetUsage(categoryId).ratio : 0;
    const movement = addMovement({
      type,
      concept: name,
      amount: parsed,
      category: categoryId,
      date: day,
      source: pendingSource,
    });

    pendingSource = "manual";

    newestId = movement.id;
    const node = document.querySelector(`[data-movement-id="${movement.id}"]`);
    node?.classList.add("is-new");
    newestId = null;

    if (type === "expense") notifyBudgetCrossing(categoryId, before);

    toast(
      `${type === "income" ? "Ingreso" : "Gasto"} añadido: ${movement.concept} · ${formatMoney(movement.amount)}`,
      { tone: "success" }
    );

    form.reset();
    date.value = todayISO();
    updateTypeOptions();
    goToStep(1);
    concept.focus();
  });
}

function initList() {
  const list = document.getElementById("movement-list");
  if (!list) return;

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;

    const removed = removeMovement(button.dataset.delete);
    if (!removed) return;

    toast(`${removed.movement.concept} eliminado.`, {
      actionLabel: "Deshacer",
      onAction: () => restoreMovement(removed.movement, removed.index),
    });
  });
}

export function initMovements() {
  initForm();
  initVoice();
  initList();
  initCategoryDialog();
  render();
  subscribe(render);
}
