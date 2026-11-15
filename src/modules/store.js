import {
  STORAGE_KEY,
  addDays,
  addMonths,
  capitalize,
  monthKey,
  monthLabel,
  parseISODate,
  round2,
  todayISO,
  toISODate,
  uid
} from './utils.js'

export const CATEGORY_COLORS = ['green', 'forest', 'amber', 'clay', 'moss', 'slate', 'ochre']

export const FREQUENCY_LABELS = {
  weekly: 'Semanal',
  monthly: 'Mensual',
  yearly: 'Anual'
}

export const SOURCE_LABELS = {
  manual: 'Manual',
  recurring: 'Automático',
  ocr: 'Ticket'
}

const listeners = new Set()
let state = null
let storageAvailable = true

function dayAgo(reference, days, day) {
  const date = new Date(reference.getFullYear(), reference.getMonth(), 1)
  const available = Math.max(1, day)
  date.setDate(Math.max(1, available - days))
  return toISODate(date)
}

function monthDate(reference, offset, day) {
  const date = new Date(reference.getFullYear(), reference.getMonth() + offset, 1)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  date.setDate(Math.min(day, last))
  return toISODate(date)
}

function seed() {
  const now = new Date()
  const day = now.getDate()
  const previous = []

  for (let offset = -5; offset <= -1; offset += 1) {
    const factor = 1 + ((Math.abs(offset) % 3) * 0.07)
    const rows = [
      ['Nómina', 2450, 'salary', 'income', 1],
      ['Alquiler', 750, 'home', 'expense', 1],
      ['Supermercado', 430 * factor, 'food', 'expense', 4],
      ['Metro y bus', 78 * factor, 'transport', 'expense', 7],
      ['Ocio', 145 * factor, 'leisure', 'expense', 11],
      ['Farmacia', 32, 'health', 'expense', 15],
      ['Suscripciones', 31.97, 'subscriptions', 'expense', 19],
      ['Varios', 64 * factor, 'other', 'expense', 24]
    ]

    for (const [concept, amount, category, type, dayOfMonth] of rows) {
      previous.push({
        id: uid('mov'),
        type,
        concept,
        amount: round2(amount),
        category,
        date: monthDate(now, offset, dayOfMonth),
        source: 'manual'
      })
    }
  }

  const currentRows = [
    ['Nómina', 2450, 'salary', 'income', 13],
    ['Alquiler', 750, 'home', 'expense', 13],
    ['Supermercado', 68.4, 'food', 'expense', 12],
    ['Metro', 9.5, 'transport', 'expense', 12],
    ['Café con leche', 3.2, 'food', 'expense', 11],
    ['Cena con amigos', 24.5, 'leisure', 'expense', 11],
    ['Farmacia', 12.9, 'health', 'expense', 10],
    ['Compra semanal', 54.3, 'food', 'expense', 10],
    ['Gasolina', 45, 'transport', 'expense', 9],
    ['Cine', 18, 'leisure', 'expense', 8],
    ['Fisioterapia', 65, 'health', 'expense', 7],
    ['Regalo de cumpleaños', 85, 'other', 'expense', 6],
    ['Concierto', 55, 'leisure', 'expense', 5],
    ['Bar', 34.5, 'leisure', 'expense', 4],
    ['Lavandería', 18, 'other', 'expense', 3],
    ['Varios', 15, 'other', 'expense', 2],
    ['Restaurante', 32.8, 'food', 'expense', 1],
    ['Compra express', 38.9, 'food', 'expense', 1],
    ['Netflix', 12.99, 'subscriptions', 'expense', 0],
    ['Bono transporte', 20, 'transport', 'expense', 0],
    ['Comida a domicilio', 24.5, 'food', 'expense', 0]
  ]

  const current = currentRows.map(([concept, amount, category, type, offset]) => ({
    id: uid('mov'),
    type,
    concept,
    amount: round2(amount),
    category,
    date: dayAgo(now, offset, day),
    source: 'manual'
  }))

  const nextMonth = toISODate(new Date(now.getFullYear(), now.getMonth() + 1, 1))

  return {
    version: 1,
    movements: [...current, ...previous],
    categories: [
      { id: 'food', name: 'Comida', kind: 'expense', color: 'green' },
      { id: 'transport', name: 'Transporte', kind: 'expense', color: 'slate' },
      { id: 'leisure', name: 'Ocio', kind: 'expense', color: 'amber' },
      { id: 'home', name: 'Hogar', kind: 'expense', color: 'forest' },
      { id: 'health', name: 'Salud', kind: 'expense', color: 'clay' },
      { id: 'subscriptions', name: 'Suscripciones', kind: 'expense', color: 'moss' },
      { id: 'other', name: 'Otros', kind: 'expense', color: 'ochre' },
      { id: 'salary', name: 'Nómina', kind: 'income', color: 'green' },
      { id: 'extras', name: 'Extras', kind: 'income', color: 'moss' }
    ],
    budgets: {
      food: 380,
      transport: 160,
      leisure: 150,
      home: 800,
      health: 80,
      subscriptions: 50,
      other: 100
    },
    recurring: [
      {
        id: uid('rec'),
        concept: 'Spotify',
        type: 'expense',
        amount: 11.99,
        category: 'subscriptions',
        frequency: 'monthly',
        nextDate: todayISO(),
        active: true
      },
      {
        id: uid('rec'),
        concept: 'Netflix',
        type: 'expense',
        amount: 12.99,
        category: 'subscriptions',
        frequency: 'monthly',
        nextDate: addDays(todayISO(), 4),
        active: true
      },
      {
        id: uid('rec'),
        concept: 'Alquiler',
        type: 'expense',
        amount: 750,
        category: 'home',
        frequency: 'monthly',
        nextDate: nextMonth,
        active: true
      },
      {
        id: uid('rec'),
        concept: 'Nómina',
        type: 'income',
        amount: 2450,
        category: 'salary',
        frequency: 'monthly',
        nextDate: nextMonth,
        active: true
      },
      {
        id: uid('rec'),
        concept: 'Gimnasio',
        type: 'expense',
        amount: 29.99,
        category: 'health',
        frequency: 'monthly',
        nextDate: addDays(todayISO(), 11),
        active: true
      }
    ],
    settings: {
      alertThreshold: 0.8
    }
  }
}

function normalize(raw) {
  if (!raw || raw.version !== 1) return null
  if (!Array.isArray(raw.movements) || !Array.isArray(raw.categories)) return null
  if (!Array.isArray(raw.recurring)) raw.recurring = []
  if (!raw.budgets || typeof raw.budgets !== 'object') raw.budgets = {}
  if (!raw.settings || typeof raw.settings !== 'object') raw.settings = {}
  if (typeof raw.settings.alertThreshold !== 'number') raw.settings.alertThreshold = 0.8
  return raw
}

function read() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return normalize(JSON.parse(raw))
  } catch {
    storageAvailable = false
    return null
  }
}

export function persist() {
  if (!state) return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    storageAvailable = true
  } catch {
    storageAvailable = false
  }
}

export function getState() {
  if (!state) initStore()
  return state
}

export function isStorageAvailable() {
  return storageAvailable
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function notify() {
  for (const fn of listeners) fn(state)
}

export function initStore() {
  if (state) return []
  state = read() || seed()
  const due = runDueRecurring()
  persist()
  return due
}

export function resetState() {
  state = seed()
  const due = runDueRecurring()
  persist()
  notify()
  return due
}

/* ------------------------------------------------------------------ */
/* Categorías                                                          */
/* ------------------------------------------------------------------ */

export function getCategory(id) {
  const found = getState()?.categories.find((category) => category.id === id)
  return found || { id, name: id || 'Sin categoría', kind: 'expense', color: 'slate' }
}

export function getCategoriesByKind(kind) {
  return getState().categories.filter((category) => category.kind === kind)
}

export function populateCategorySelect(select, kind, selectedId) {
  if (!select) return
  const categories = getCategoriesByKind(kind)
  select.replaceChildren()

  for (const category of categories) {
    const option = document.createElement('option')
    option.value = category.id
    option.textContent = category.name
    select.append(option)
  }

  const exists = categories.some((category) => category.id === selectedId)
  if (exists) {
    select.value = selectedId
  } else if (categories[0]) {
    select.value = categories[0].id
  }
}

export function addCategory(name, kind) {
  const clean = capitalize(name)
  if (!clean) return null

  const exists = getState().categories.some(
    (category) => category.name.toLowerCase() === clean.toLowerCase()
  )
  if (exists) return null

  const category = {
    id: uid('cat'),
    name: clean,
    kind: kind === 'income' ? 'income' : 'expense',
    color: CATEGORY_COLORS[getState().categories.length % CATEGORY_COLORS.length]
  }

  getState().categories.push(category)
  persist()
  notify()
  return category
}

/* ------------------------------------------------------------------ */
/* Movimientos                                                         */
/* ------------------------------------------------------------------ */

export function addMovement({ type, concept, amount, category, date, source = 'manual' }) {
  const movement = {
    id: uid('mov'),
    type: type === 'income' ? 'income' : 'expense',
    concept: capitalize(concept),
    amount: round2(amount),
    category,
    date: date || todayISO(),
    source
  }

  getState().movements.unshift(movement)
  persist()
  notify()
  return movement
}

export function removeMovement(id) {
  const list = getState().movements
  const index = list.findIndex((movement) => movement.id === id)
  if (index < 0) return null
  const [movement] = list.splice(index, 1)
  persist()
  notify()
  return { movement, index }
}

export function restoreMovement(movement, index) {
  const list = getState().movements
  const safeIndex = Math.min(Math.max(index, 0), list.length)
  list.splice(safeIndex, 0, movement)
  persist()
  notify()
}

export function getMonthMovements(reference = new Date()) {
  const key = monthKey(reference)
  return getState().movements.filter((movement) => monthKey(movement.date) === key)
}

export function getTotals(movements) {
  return movements.reduce(
    (totals, movement) => {
      if (movement.type === 'income') {
        totals.income += movement.amount
      } else {
        totals.expense += movement.amount
      }
      totals.balance = totals.income - totals.expense
      return totals
    },
    { income: 0, expense: 0, balance: 0 }
  )
}

/* ------------------------------------------------------------------ */
/* Presupuestos                                                        */
/* ------------------------------------------------------------------ */

export function setBudget(categoryId, limit) {
  const value = Number(limit)
  getState().budgets[categoryId] = Number.isFinite(value) && value > 0 ? round2(value) : 0
  persist()
  notify()
}

export function getBudgetUsage(categoryId, reference = new Date()) {
  const category = getCategory(categoryId)
  const limit = Number(getState().budgets[categoryId]) || 0
  const spent = getMonthMovements(reference)
    .filter((movement) => movement.type === 'expense' && movement.category === categoryId)
    .reduce((total, movement) => total + movement.amount, 0)

  return {
    category,
    limit,
    spent: round2(spent),
    remaining: round2(Math.max(0, limit - spent)),
    ratio: limit > 0 ? spent / limit : 0
  }
}

export function getBudgetStatuses(reference = new Date()) {
  const threshold = getState().settings.alertThreshold

  return getCategoriesByKind('expense').map((category) => {
    const usage = getBudgetUsage(category.id, reference)
    let status = 'none'

    if (usage.limit > 0) {
      if (usage.ratio >= 1) status = 'over'
      else if (usage.ratio >= threshold) status = 'near'
      else status = 'ok'
    }

    return { ...usage, status }
  })
}

/* ------------------------------------------------------------------ */
/* Informes                                                            */
/* ------------------------------------------------------------------ */

export function getPeriodMonths(period = '6m', reference = new Date()) {
  const count =
    period === 'year'
      ? reference.getMonth() + 1
      : Math.max(1, Number.parseInt(period, 10) || 6)

  const months = []
  for (let index = count - 1; index >= 0; index -= 1) {
    const date = new Date(reference.getFullYear(), reference.getMonth() - index, 1)
    months.push({
      key: monthKey(date),
      date,
      label: monthLabel(date)
    })
  }
  return months
}

export function getPeriodLabel(period = '6m') {
  if (period === 'year') return 'Este año'
  return `Últimos ${Number.parseInt(period, 10) || 6} meses`
}

export function getMovementsForPeriod(period = '6m', reference = new Date()) {
  const keys = new Set(getPeriodMonths(period, reference).map((month) => month.key))
  return getState()
    .movements.filter((movement) => keys.has(monthKey(movement.date)))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function getMonthlySeries(period = '6m', reference = new Date()) {
  const months = getPeriodMonths(period, reference)

  return months.map((month) => {
    const movements = getState().movements.filter(
      (movement) => monthKey(movement.date) === month.key
    )
    const totals = getTotals(movements)
    return { ...month, ...totals }
  })
}

export function getCategoryBreakdown(movements) {
  const totals = new Map()

  for (const movement of movements) {
    if (movement.type !== 'expense') continue
    totals.set(movement.category, (totals.get(movement.category) || 0) + movement.amount)
  }

  const rows = [...totals.entries()]
    .map(([id, amount]) => ({ category: getCategory(id), amount: round2(amount) }))
    .sort((a, b) => b.amount - a.amount)

  const total = rows.reduce((sum, row) => sum + row.amount, 0)
  return rows.map((row) => ({ ...row, share: total > 0 ? row.amount / total : 0, total }))
}

/* ------------------------------------------------------------------ */
/* Recurrentes                                                         */
/* ------------------------------------------------------------------ */

export function advanceByFrequency(iso, frequency) {
  if (frequency === 'weekly') return addDays(iso, 7)
  if (frequency === 'yearly') return addMonths(iso, 12)
  return addMonths(iso, 1)
}

export function addRecurring({ concept, type, amount, category, frequency, nextDate }) {
  const item = {
    id: uid('rec'),
    concept: capitalize(concept),
    type: type === 'income' ? 'income' : 'expense',
    amount: round2(amount),
    category,
    frequency: ['weekly', 'yearly'].includes(frequency) ? frequency : 'monthly',
    nextDate: nextDate || todayISO(),
    active: true
  }

  getState().recurring.push(item)
  persist()
  notify()
  return item
}

export function toggleRecurring(id, active) {
  const item = getState().recurring.find((entry) => entry.id === id)
  if (!item) return
  item.active = Boolean(active)
  persist()
  notify()
}

export function removeRecurring(id) {
  const list = getState().recurring
  const index = list.findIndex((item) => item.id === id)
  if (index < 0) return
  list.splice(index, 1)
  persist()
  notify()
}

export function registerRecurringNow(id) {
  const item = getState().recurring.find((entry) => entry.id === id)
  if (!item || !item.active) return null

  const movement = addMovement({
    type: item.type,
    concept: item.concept,
    amount: item.amount,
    category: item.category,
    date: todayISO(),
    source: 'recurring'
  })

  const base = item.nextDate > todayISO() ? item.nextDate : todayISO()
  item.nextDate = advanceByFrequency(base, item.frequency)
  persist()
  notify()

  return movement
}

export function runDueRecurring(today = todayISO()) {
  const registered = []

  for (const item of getState().recurring) {
    if (!item.active) continue

    let guard = 0
    while (item.nextDate <= today && guard < 120) {
      registered.push(
        addMovement({
          type: item.type,
          concept: item.concept,
          amount: item.amount,
          category: item.category,
          date: item.nextDate,
          source: 'recurring'
        })
      )
      item.nextDate = advanceByFrequency(item.nextDate, item.frequency)
      guard += 1
    }
  }

  return registered
}

export function getRecurringTotals() {
  const monthlyFactor = { weekly: 4.33, monthly: 1, yearly: 1 / 12 }

  return getState().recurring.reduce(
    (totals, item) => {
      if (!item.active) return totals
      const monthly = item.amount * (monthlyFactor[item.frequency] || 1)
      if (item.type === 'income') totals.income += monthly
      else totals.expense += monthly
      return totals
    },
    { expense: 0, income: 0 }
  )
}

/* ------------------------------------------------------------------ */

export function findMovement(id) {
  return getState().movements.find((movement) => movement.id === id) || null
}

export function getMovementDate(reference = new Date()) {
  return toISODate(reference)
}

export function parseDateSafe(value) {
  return parseISODate(value)
}
