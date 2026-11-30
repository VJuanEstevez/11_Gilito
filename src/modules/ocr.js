import { prefillMovement } from "./movements.js";
import { prefersReducedMotion, toast } from "./ui.js";
import { formatDay, formatFullDate, formatMoney, todayISO } from "./utils.js";

const SAMPLE = {
  merchant: "Mercado de la Plaza",
  amount: 23.85,
  category: "food",
};

let scanning = false;
let timers = [];
let objectUrl = "";

function clearTimers() {
  timers.forEach((timer) => window.clearTimeout(timer));
  timers = [];
}

function setBusy(busy) {
  scanning = busy;
  const sample = document.getElementById("scan-sample");
  const file = document.getElementById("receipt-file");
  if (sample) sample.disabled = busy;
  if (file) file.disabled = busy;
}

function resetUpload() {
  const preview = document.getElementById("receipt-preview");
  const receipt = document.getElementById("receipt");
  const file = document.getElementById("receipt-file");

  if (objectUrl) {
    URL.revokeObjectURL(objectUrl);
    objectUrl = "";
  }

  if (preview) {
    preview.removeAttribute("src");
    preview.hidden = true;
  }

  if (file) file.value = "";
  receipt?.classList.remove("has-upload", "has-result");
}

function reset() {
  clearTimers();
  setBusy(false);
  resetUpload();

  const receipt = document.getElementById("receipt");
  const result = document.getElementById("ocr-result");
  const status = document.getElementById("ocr-status");

  receipt?.classList.remove("is-scanning");
  if (result) result.hidden = true;
  if (status)
    status.textContent =
      "Sube una foto o prueba con el ticket de ejemplo. La lectura se simula en local.";
}

function finishScan() {
  const receipt = document.getElementById("receipt");
  const result = document.getElementById("ocr-result");
  const status = document.getElementById("ocr-status");
  const today = todayISO();

  const merchant = document.getElementById("ocr-merchant");
  const date = document.getElementById("ocr-date");
  const total = document.getElementById("ocr-total");
  const category = document.getElementById("ocr-category");

  if (merchant) merchant.textContent = SAMPLE.merchant;
  if (date) date.textContent = formatFullDate(today);
  if (total) total.textContent = formatMoney(SAMPLE.amount);
  if (category) category.textContent = "Comida";

  receipt?.classList.remove("is-scanning");
  receipt?.classList.add("has-result");
  if (result) result.hidden = false;
  if (status) status.textContent = "Ticket leído. Revisa el importe, la fecha y el comercio.";
  setBusy(false);
}

function startScan(label = "Leyendo el ticket…") {
  if (scanning) return;

  clearTimers();
  setBusy(true);

  const receipt = document.getElementById("receipt");
  const result = document.getElementById("ocr-result");
  const status = document.getElementById("ocr-status");

  receipt?.classList.remove("has-result");
  receipt?.classList.add("is-scanning");
  if (result) result.hidden = true;
  if (status) status.textContent = label;

  if (prefersReducedMotion()) {
    timers.push(window.setTimeout(finishScan, 350));
    return;
  }

  timers.push(
    window.setTimeout(() => {
      if (status) status.textContent = "Detectando comercio y fecha…";
    }, 800)
  );

  timers.push(
    window.setTimeout(() => {
      if (status) status.textContent = "Comprobando el importe…";
    }, 1600)
  );

  timers.push(window.setTimeout(finishScan, 2300));
}

export function initOcr() {
  const receiptDate = document.getElementById("receipt-date");
  if (receiptDate) receiptDate.textContent = formatDay(todayISO());

  document.getElementById("scan-sample")?.addEventListener("click", () => {
    resetUpload();
    startScan("Leyendo el ticket de ejemplo…");
  });

  document.getElementById("receipt-file")?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast("Elige una imagen del ticket.", { tone: "warn" });
      event.target.value = "";
      return;
    }

    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file);

    const preview = document.getElementById("receipt-preview");
    const receipt = document.getElementById("receipt");

    if (preview) {
      preview.src = objectUrl;
      preview.hidden = false;
    }

    receipt?.classList.add("has-upload");
    startScan("Analizando tu foto (demostración local)…");
  });

  document.getElementById("ocr-use")?.addEventListener("click", () => {
    prefillMovement({
      type: "expense",
      concept: SAMPLE.merchant,
      amount: SAMPLE.amount,
      category: SAMPLE.category,
      date: todayISO(),
      source: "ocr",
    });
  });

  document.getElementById("ocr-reset")?.addEventListener("click", reset);
}
