import { getReportContext } from "./charts.js";
import { SOURCE_LABELS, getBudgetStatuses, getCategory, subscribe } from "./store.js";
import { toast } from "./ui.js";
import {
  escapeHtml,
  formatFullDate,
  formatMoney,
  formatPercent,
  formatShortNumeric,
  todayISO,
} from "./utils.js";

function download(content, mime, filename) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function updateScope(context = getReportContext()) {
  const node = document.getElementById("export-scope");
  if (!node) return;

  const count = context.movements.length;
  node.textContent = `${count} ${count === 1 ? "movimiento" : "movimientos"} · ${context.label}`;
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function extractCsv() {
  const context = getReportContext();
  const rows = [
    ["Fecha", "Tipo", "Concepto", "Categoría", "Importe (EUR)", "Origen"],
    ...context.movements.map((movement) => [
      formatShortNumeric(movement.date),
      movement.type === "income" ? "Ingreso" : "Gasto",
      movement.concept,
      getCategory(movement.category).name,
      movement.amount.toFixed(2).replace(".", ","),
      SOURCE_LABELS[movement.source] || "Manual",
    ]),
  ];

  const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(";")).join("\r\n")}`;
  const filename = `gilito-movimientos-${context.period}-${todayISO()}.csv`;

  download(csv, "text/csv;charset=utf-8", filename);
  toast(`CSV descargado · ${context.movements.length} movimientos.`, { tone: "success" });
}

function extractExcel() {
  const context = getReportContext();
  const rows = context.movements
    .map(
      (movement) => `
        <tr>
          <td>${formatShortNumeric(movement.date)}</td>
          <td>${movement.type === "income" ? "Ingreso" : "Gasto"}</td>
          <td>${escapeHtml(movement.concept)}</td>
          <td>${escapeHtml(getCategory(movement.category).name)}</td>
          <td style="mso-number-format:'0.00'">${movement.amount.toFixed(2)}</td>
          <td>${SOURCE_LABELS[movement.source] || "Manual"}</td>
        </tr>`
    )
    .join("");

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
      <head>
        <meta charset="utf-8">
        <style>
          table { border-collapse: collapse; font-family: Arial, sans-serif; }
          th, td { border: 1px solid #999; padding: 6px 10px; }
          th { background: #0D4038; color: #ffffff; }
          .title { font-size: 18px; font-weight: bold; background: none; border: none; }
        </style>
      </head>
      <body>
        <table>
          <tr><td class="title" colspan="6">Gilito · Movimientos</td></tr>
          <tr><td colspan="6">${escapeHtml(context.label)} · Generado el ${formatFullDate(todayISO())}</td></tr>
          <tr>
            <th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Categoría</th><th>Importe (EUR)</th><th>Origen</th>
          </tr>
          ${rows}
        </table>
      </body>
    </html>`;

  const filename = `gilito-movimientos-${context.period}-${todayISO()}.xls`;
  download(html, "application/vnd.ms-excel;charset=utf-8", filename);
  toast(`Excel descargado · ${context.movements.length} movimientos.`, { tone: "success" });
}

function statusLabel(status) {
  if (status === "over") return "Superado";
  if (status === "near") return "Cerca del límite";
  if (status === "ok") return "En curso";
  return "Sin límite";
}

function buildPrintReport() {
  const context = getReportContext();
  const budgets = getBudgetStatuses();
  const balance = context.totals.income - context.totals.expense;

  return `
    <header class="print-report__head">
      <div class="print-report__brand">
        <span class="print-report__mark" aria-hidden="true">G</span>
        <div>
          <strong>Gilito</strong>
          <span>Control de gastos</span>
        </div>
      </div>
      <div class="print-report__meta">
        <span>Estado de cuenta</span>
        <span>${escapeHtml(context.label)}</span>
        <span>Generado el ${formatFullDate(todayISO())}</span>
      </div>
    </header>

    <section class="print-report__summary">
      <div><span>Ingresos</span><strong>${formatMoney(context.totals.income)}</strong></div>
      <div><span>Gastos</span><strong>${formatMoney(context.totals.expense)}</strong></div>
      <div><span>Balance</span><strong>${formatMoney(balance)}</strong></div>
      <div><span>Gasto medio / mes</span><strong>${formatMoney(context.totals.expense / Math.max(1, context.months.length))}</strong></div>
    </section>

    <section>
      <h2>Movimientos</h2>
      <table>
        <thead>
          <tr><th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Categoría</th><th>Origen</th><th class="num">Importe</th></tr>
        </thead>
        <tbody>
          ${context.movements
            .map(
              (movement) => `
                <tr>
                  <td>${formatShortNumeric(movement.date)}</td>
                  <td>${movement.type === "income" ? "Ingreso" : "Gasto"}</td>
                  <td>${escapeHtml(movement.concept)}</td>
                  <td>${escapeHtml(getCategory(movement.category).name)}</td>
                  <td>${SOURCE_LABELS[movement.source] || "Manual"}</td>
                  <td class="num">${movement.type === "income" ? "+" : "−"}${formatMoney(movement.amount)}</td>
                </tr>`
            )
            .join("")}
        </tbody>
      </table>
      ${context.movements.length ? "" : '<p class="print-report__empty">Sin movimientos en este periodo.</p>'}
    </section>

    <section>
      <h2>Presupuestos del mes</h2>
      <table>
        <thead>
          <tr><th>Categoría</th><th class="num">Gastado</th><th class="num">Límite</th><th class="num">Uso</th><th>Estado</th></tr>
        </thead>
        <tbody>
          ${budgets
            .map(
              (budget) => `
                <tr>
                  <td>${escapeHtml(budget.category.name)}</td>
                  <td class="num">${formatMoney(budget.spent)}</td>
                  <td class="num">${budget.limit > 0 ? formatMoney(budget.limit) : "—"}</td>
                  <td class="num">${budget.limit > 0 ? formatPercent(budget.ratio) : "—"}</td>
                  <td>${statusLabel(budget.status)}</td>
                </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </section>

    <footer class="print-report__foot">
      <span>Gilito · Finanzas en local</span>
      <span>Tus datos viven únicamente en este navegador.</span>
    </footer>`;
}

function printReport() {
  const container = document.getElementById("print-report");
  if (!container) return;

  container.innerHTML = buildPrintReport();
  document.body.classList.add("is-printing");

  const cleanup = () => {
    document.body.classList.remove("is-printing");
    window.removeEventListener("afterprint", cleanup);
  };

  window.addEventListener("afterprint", cleanup);

  toast("Abriendo el informe. Elige «Guardar como PDF» en el diálogo de impresión.", {
    duration: 6500,
  });

  window.setTimeout(() => window.print(), 120);
}

export function initExport() {
  document.getElementById("export-csv")?.addEventListener("click", extractCsv);
  document.getElementById("export-excel")?.addEventListener("click", extractExcel);
  document.getElementById("export-pdf")?.addEventListener("click", printReport);

  document.addEventListener("gilito:report-change", () => updateScope());
  subscribe(() => updateScope());

  updateScope();
}
