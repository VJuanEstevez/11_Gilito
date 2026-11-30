import { closeDrawer } from "./navigation.js";
import { clearState, getState, setAlertThreshold, subscribe } from "./store.js";
import { closeDialog, openDialog, toast } from "./ui.js";

function syncThreshold() {
  const range = document.getElementById("settings-threshold");
  const value = document.getElementById("settings-threshold-value");
  if (!range || !value) return;

  const percent = Math.round(getState().settings.alertThreshold * 100);
  range.value = String(percent);
  value.textContent = `${percent} %`;
}

export function initSettings() {
  const button = document.getElementById("settings-button");
  const dialog = document.getElementById("settings-dialog");
  const form = document.getElementById("settings-form");
  const range = document.getElementById("settings-threshold");
  const clear = document.getElementById("settings-clear");
  const confirmation = document.getElementById("settings-confirm");
  const cancelClear = document.getElementById("settings-clear-cancel");
  const confirmClear = document.getElementById("settings-clear-confirm");
  if (!button || !dialog || !form || !range) return;

  button.addEventListener("click", () => {
    closeDrawer();
    syncThreshold();
    if (confirmation) confirmation.hidden = true;
    openDialog(dialog);
  });

  range.addEventListener("input", () => {
    const value = document.getElementById("settings-threshold-value");
    if (value) value.textContent = `${range.value} %`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    setAlertThreshold(Number(range.value) / 100);
    closeDialog(dialog);
    toast(`Avisos configurados al ${range.value} %.`, { tone: "success" });
  });

  clear?.addEventListener("click", () => {
    if (!confirmation) return;
    confirmation.hidden = false;
    cancelClear?.focus();
  });

  cancelClear?.addEventListener("click", () => {
    if (confirmation) confirmation.hidden = true;
    clear?.focus();
  });

  confirmClear?.addEventListener("click", () => {
    clearState();
    if (confirmation) confirmation.hidden = true;
    closeDialog(dialog);
    toast("Todos los datos han sido borrados.", { tone: "success" });
  });

  subscribe(syncThreshold);
}
