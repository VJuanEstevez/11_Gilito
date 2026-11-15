import { getBudgetStatuses, getBudgetUsage, setBudget, subscribe } from './store.js'
import { notifyBudgetCrossing } from './alerts.js'
import { openDialog, toast } from './ui.js'
import { escapeHtml, formatMoney, formatPercent, parseAmount } from './utils.js'

let editingId = null

function stateLabel(status, usage) {
  if (status === 'none') return 'Sin límite definido'
  if (status === 'over') return `Superado por ${formatMoney(Math.max(0, usage.spent - usage.limit))}`
  if (status === 'near') return `Cerca del límite · quedan ${formatMoney(usage.remaining)}`
  return `Quedan ${formatMoney(usage.remaining)}`
}

function render() {
  const list = document.getElementById('budget-list')
  if (!list) return

  const statuses = getBudgetStatuses()
  const tracked = statuses.filter((item) => item.limit > 0)
  const totalLimit = tracked.reduce((sum, item) => sum + item.limit, 0)
  const totalSpent = tracked.reduce((sum, item) => sum + item.spent, 0)

  const limitNode = document.getElementById('budget-total-limit')
  const spentNode = document.getElementById('budget-total-spent')
  const leftNode = document.getElementById('budget-total-left')

  if (limitNode) limitNode.textContent = formatMoney(totalLimit)
  if (spentNode) spentNode.textContent = formatMoney(totalSpent)
  if (leftNode) leftNode.textContent = formatMoney(Math.max(0, totalLimit - totalSpent))

  if (!statuses.length) {
    list.innerHTML = `
      <p class="budget-empty">Crea una categoría de gasto para empezar a presupuestar.</p>`
    return
  }

  list.innerHTML = statuses
    .map((item) => {
      const hasLimit = item.limit > 0
      const percent = hasLimit ? Math.min(100, Math.round(item.ratio * 100)) : 0

      return `
        <article class="budget" data-state="${item.status}">
          <div class="budget__head">
            <span class="cat-dot cat--${item.category.color}" aria-hidden="true"></span>
            <h3 class="budget__name">${escapeHtml(item.category.name)}</h3>
            <button
              class="icon-btn"
              type="button"
              data-budget-edit="${item.category.id}"
              aria-label="Editar presupuesto de ${escapeHtml(item.category.name)}"
              title="Editar límite"
            >
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-pencil"></use></svg>
            </button>
          </div>

          <p class="budget__figures">
            <strong>${formatMoney(item.spent)}</strong>
            <span>${hasLimit ? `de ${formatMoney(item.limit)}` : 'sin límite'}</span>
          </p>

          ${
            hasLimit
              ? `<progress
                   class="budget__bar"
                   max="${item.limit}"
                   value="${Math.min(item.spent, item.limit)}"
                   aria-label="${escapeHtml(item.category.name)}: ${formatMoney(item.spent)} de ${formatMoney(item.limit)}"
                 ></progress>`
              : '<div class="budget__bar budget__bar--empty" aria-hidden="true"><span></span></div>'
          }

          <p class="budget__status">
            <span class="budget__percent">${hasLimit ? `${formatPercent(item.ratio)}` : '—'}</span>
            <span>${stateLabel(item.status, item)}</span>
          </p>
        </article>`
    })
    .join('')
}

function initEdit() {
  const list = document.getElementById('budget-list')
  const dialog = document.getElementById('budget-dialog')
  const form = document.getElementById('budget-form')
  const input = document.getElementById('budget-limit')
  const note = document.getElementById('budget-dialog-category')
  const error = document.getElementById('budget-error')
  if (!list || !dialog || !form || !input) return

  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-budget-edit]')
    if (!button) return

    editingId = button.dataset.budgetEdit
    const usage = getBudgetUsage(editingId)

    note.textContent = `${usage.category.name} · presupuesto mensual`
    input.value = usage.limit > 0 ? String(usage.limit).replace('.', ',') : ''
    error.hidden = true
    openDialog(dialog)

    window.setTimeout(() => input.select(), 60)
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()

    if (!editingId) return

    const raw = input.value.trim()
    const value = raw === '' ? 0 : parseAmount(raw)

    if (!Number.isFinite(value) || value < 0) {
      error.textContent = 'Introduce un límite válido o déjalo vacío para quitarlo.'
      error.hidden = false
      input.focus()
      return
    }

    const before = getBudgetUsage(editingId).ratio
    error.hidden = true
    setBudget(editingId, value)
    dialog.close()

    if (value === 0) {
      toast('Límite retirado de la categoría.', { tone: 'success' })
    } else {
      toast(`Límite actualizado a ${formatMoney(value)}.`, { tone: 'success' })
      notifyBudgetCrossing(editingId, before)
    }

    editingId = null
  })
}

export function initBudgets() {
  render()
  initEdit()
  subscribe(render)
}
