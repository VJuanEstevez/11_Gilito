import { initStore } from './modules/store.js'
import {
  initCursor,
  initDialogs,
  initHeader,
  initReveals,
  initYear,
  toast
} from './modules/ui.js'
import { initMovements } from './modules/movements.js'
import { initAlerts } from './modules/alerts.js'
import { initBudgets } from './modules/budgets.js'
import { initRecurring } from './modules/recurring.js'
import { initCharts } from './modules/charts.js'
import { initOcr } from './modules/ocr.js'
import { initExport } from './modules/export.js'
import { capitalize, formatMoney, monthLabel } from './modules/utils.js'

const due = initStore()

const heroMonth = document.getElementById('hero-month')
if (heroMonth) {
  heroMonth.textContent = capitalize(monthLabel(new Date(), { year: true }))
}

initHeader()
initDialogs()
initYear()
initReveals()
initCursor()

initMovements()
initAlerts()
initBudgets()
initRecurring()
initCharts()
initOcr()
initExport()

if (due.length) {
  const names = due.map((movement) => `${movement.concept} (${formatMoney(movement.amount)})`)
  toast(
    due.length === 1
      ? `Registro automático: ${names[0]}.`
      : `Registros automáticos: ${names.join(', ')}.`,
    { tone: 'success', duration: 7000 }
  )
}
