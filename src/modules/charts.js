import {
  getCategoryBreakdown,
  getMonthlySeries,
  getMovementsForPeriod,
  getPeriodLabel,
  getPeriodMonths,
  getTotals,
  subscribe,
} from "./store.js";
import { animateNumber } from "./ui.js";
import { escapeHtml, formatCompact, formatMoney, formatPercent } from "./utils.js";

let period = "6m";

function niceMax(value) {
  if (!Number.isFinite(value) || value <= 0) return 100;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const steps = [1, 2, 2.5, 5, 10];
  const nice = steps.find((step) => normalized <= step) ?? 10;
  return nice * magnitude;
}

function buildChart(series) {
  const width = 760;
  const height = 320;
  const margin = { top: 28, right: 20, bottom: 44, left: 62 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const bottom = margin.top + plotHeight;
  const max = niceMax(Math.max(100, ...series.flatMap((item) => [item.income, item.expense])));
  const stepX = plotWidth / Math.max(1, series.length - 1);

  const x = (index) =>
    series.length === 1 ? margin.left + plotWidth / 2 : margin.left + index * stepX;
  const y = (value) => margin.top + plotHeight - (value / max) * plotHeight;

  const grid = [];
  for (let index = 0; index <= 4; index += 1) {
    const value = (max / 4) * index;
    const lineY = y(value);
    grid.push(
      `<line class="chart__gridline" x1="${margin.left}" y1="${lineY}" x2="${width - margin.right}" y2="${lineY}" />`
    );
    grid.push(
      `<text class="chart__axis" x="${margin.left - 12}" y="${lineY + 4}" text-anchor="end">${formatCompact(value)}</text>`
    );
  }

  const expensePoints = series.map((item, index) => [x(index), y(item.expense)]);
  const incomePoints = series.map((item, index) => [x(index), y(item.income)]);

  const toPath = (points) =>
    points
      .map(([cx, cy], index) => `${index === 0 ? "M" : "L"}${cx.toFixed(1)} ${cy.toFixed(1)}`)
      .join(" ");

  const expensePath = toPath(expensePoints);
  const incomePath = toPath(incomePoints);
  const areaPath = `${expensePath} L ${x(series.length - 1).toFixed(1)} ${bottom} L ${x(0).toFixed(1)} ${bottom} Z`;

  const labels = series
    .map((item, index) => {
      const show = series.length <= 8 || index % 2 === 0 || index === series.length - 1;
      if (!show) return "";
      return `<text class="chart__axis chart__axis--x" x="${x(index)}" y="${height - 14}" text-anchor="middle">${escapeHtml(item.label)}</text>`;
    })
    .join("");

  const points = series
    .map((item, index) => {
      const [ex, ey] = expensePoints[index];
      const [ix, iy] = incomePoints[index];
      const title = `${item.label}: ${formatMoney(item.expense)} de gastos y ${formatMoney(item.income)} de ingresos`;
      return `
        <g class="chart__point">
          <circle cx="${ex}" cy="${ey}" r="9" class="chart__hit" />
          <circle cx="${ex}" cy="${ey}" r="4" class="chart__dot chart__dot--expense" />
          <circle cx="${ix}" cy="${iy}" r="4" class="chart__dot chart__dot--income" />
          <title>${escapeHtml(title)}</title>
        </g>`;
    })
    .join("");

  return `
    <svg
      viewBox="0 0 ${width} ${height}"
      role="img"
      aria-labelledby="chart-title chart-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="chart-title">Evolución de ingresos y gastos</title>
      <desc id="chart-desc">
        Gráfico de líneas con los ingresos y los gastos mensuales del periodo: ${escapeHtml(getPeriodLabel(period).toLowerCase())}.
      </desc>

      <defs>
        <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ED7B22" stop-opacity=".26" />
          <stop offset="100%" stop-color="#ED7B22" stop-opacity="0" />
        </linearGradient>
      </defs>

      ${grid.join("")}
      <path class="chart__area" d="${areaPath}" fill="url(#chart-area)" />
      <path class="chart__line chart__line--income" pathLength="1" d="${incomePath}" />
      <path class="chart__line chart__line--expense" pathLength="1" d="${expensePath}" />
      ${points}
      ${labels}
    </svg>`;
}

function renderChartTable(series) {
  const table = document.getElementById("chart-table");
  if (!table) return;

  table.innerHTML = `
    <table>
      <caption>Datos de ${escapeHtml(getPeriodLabel(period).toLowerCase())}</caption>
      <thead>
        <tr><th scope="col">Mes</th><th scope="col">Ingresos</th><th scope="col">Gastos</th><th scope="col">Balance</th></tr>
      </thead>
      <tbody>
        ${series
          .map(
            (item) => `
              <tr>
                <th scope="row">${escapeHtml(item.label)}</th>
                <td>${formatMoney(item.income)}</td>
                <td>${formatMoney(item.expense)}</td>
                <td>${formatMoney(item.balance)}</td>
              </tr>`
          )
          .join("")}
      </tbody>
    </table>`;
}

function renderBreakdown() {
  const list = document.getElementById("category-breakdown");
  if (!list) return;

  const movements = getMovementsForPeriod(period);
  const rows = getCategoryBreakdown(movements);

  if (!rows.length) {
    list.innerHTML = '<li class="breakdown__empty">No hay gastos en este periodo.</li>';
    return;
  }

  list.innerHTML = rows
    .map(
      (row) => `
        <li class="breakdown__row">
          <div class="breakdown__head">
            <span class="breakdown__name">
              <span class="cat-dot cat--${row.category.color}" aria-hidden="true"></span>
              ${escapeHtml(row.category.name)}
            </span>
            <span class="breakdown__amount">${formatMoney(row.amount)}</span>
          </div>
          <div class="breakdown__track" aria-hidden="true">
            <span class="breakdown__fill cat-bg--${row.category.color}" style="width: ${(row.share * 100).toFixed(1)}%"></span>
          </div>
          <p class="breakdown__meta">${formatPercent(row.share)} del gasto</p>
        </li>`
    )
    .join("");
}

function renderKpis() {
  const movements = getMovementsForPeriod(period);
  const totals = getTotals(movements);
  const months = Math.max(1, getPeriodMonths(period).length);
  const average = totals.expense / months;

  animateNumber(document.getElementById("report-expense"), totals.expense);
  animateNumber(document.getElementById("report-income"), totals.income);
  animateNumber(document.getElementById("report-balance"), totals.balance);
  animateNumber(document.getElementById("report-average"), average);
}

function render() {
  const series = getMonthlySeries(period);
  const chart = document.getElementById("chart-evolution");

  if (chart) chart.innerHTML = buildChart(series);

  renderChartTable(series);
  renderKpis();
  renderBreakdown();

  document.dispatchEvent(new CustomEvent("gilito:report-change"));
}

export function getReportContext() {
  return {
    period,
    label: getPeriodLabel(period),
    months: getPeriodMonths(period),
    movements: getMovementsForPeriod(period),
    totals: getTotals(getMovementsForPeriod(period)),
  };
}

export function initCharts() {
  const radios = [...document.querySelectorAll('input[name="report-period"]')];

  for (const radio of radios) {
    radio.checked = radio.value === period;
    radio.addEventListener("change", () => {
      if (!radio.checked) return;
      period = radio.value;
      render();
    });
  }

  render();
  subscribe(render);
}
