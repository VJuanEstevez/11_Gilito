export const STORAGE_KEY = "gilito:state:v2";
export const LOCALE = "es-ES";

const numberFormatter = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 2,
  useGrouping: true,
});

const inputNumberFormatter = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 2,
  useGrouping: false,
});

const moneyFormatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
  useGrouping: true,
});

const compactFormatter = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 0,
  useGrouping: true,
});

export function uid(prefix = "id") {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function round2(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function formatNumber(value) {
  return numberFormatter.format(Number(value) || 0);
}

export function formatInputNumber(value) {
  return inputNumberFormatter.format(Number(value) || 0);
}

export function formatCompact(value) {
  return compactFormatter.format(Number(value) || 0);
}

export function formatMoney(value) {
  return moneyFormatter.format(Number(value) || 0);
}

export function formatPercent(ratio) {
  return `${Math.round((Number(ratio) || 0) * 100)} %`;
}

export function todayISO() {
  return toISODate(new Date());
}

export function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseISODate(iso) {
  const [year, month, day] = String(iso).split("-").map(Number);
  if (!year || !month || !day) return new Date();
  return new Date(year, month - 1, day);
}

export function addDays(iso, days) {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + Number(days));
  return toISODate(date);
}

export function addMonths(iso, months) {
  const date = parseISODate(iso);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + Number(months));
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, lastDay));
  return toISODate(date);
}

export function monthKey(value) {
  const date = typeof value === "string" ? parseISODate(value) : value;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function monthLabel(value, options = {}) {
  const date = typeof value === "string" ? parseISODate(value) : value;
  return new Intl.DateTimeFormat(LOCALE, {
    month: "short",
    year: options.year ? "numeric" : undefined,
  })
    .format(date)
    .replace(".", "");
}

export function formatDay(iso) {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "short",
  })
    .format(parseISODate(iso))
    .replace(".", "");
}

export function formatFullDate(iso) {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parseISODate(iso));
}

export function formatShortNumeric(iso) {
  const date = parseISODate(iso);
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
}

export function startOfMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function daysInMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

export function parseAmount(raw) {
  if (raw === null || raw === undefined) return NaN;
  if (typeof raw === "number") return raw;

  let value = String(raw)
    .trim()
    .replace(/[^\d.,-]/g, "");
  if (!value) return NaN;

  const comma = value.lastIndexOf(",");
  const dot = value.lastIndexOf(".");

  if (comma > -1 && dot > -1) {
    if (comma > dot) {
      value = value.replace(/\./g, "").replace(",", ".");
    } else {
      value = value.replace(/,/g, "");
    }
  } else if (comma > -1) {
    const parts = value.split(",");
    if (parts.length > 2) {
      const last = parts.at(-1);
      value = last.length <= 2 ? `${parts.slice(0, -1).join("")}.${last}` : parts.join("");
    } else {
      value = value.replace(",", ".");
    }
  } else if (dot > -1) {
    const parts = value.split(".");
    if (parts.length > 2) {
      const last = parts.at(-1);
      value = last.length <= 2 ? `${parts.slice(0, -1).join("")}.${last}` : parts.join("");
    } else {
      const [whole, decimals] = parts;
      if (decimals.length === 3) value = `${whole}${decimals}`;
    }
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function capitalize(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function debounce(fn, wait = 150) {
  let timer = 0;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}
