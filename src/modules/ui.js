import { formatNumber } from './utils.js'

const frames = new WeakMap()

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function animateNumber(node, to, { formatter = formatNumber, duration = 720 } = {}) {
  if (!node) return

  const pending = frames.get(node)
  if (pending) cancelAnimationFrame(pending)

  const target = Number(to) || 0
  const from = Number(node.dataset.animatedValue)

  if (!Number.isFinite(from) || prefersReducedMotion()) {
    node.textContent = formatter(target)
    node.dataset.animatedValue = String(target)
    return
  }

  if (from === target) {
    node.textContent = formatter(target)
    return
  }

  const start = performance.now()

  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - progress, 3)
    node.textContent = formatter(from + (target - from) * eased)

    if (progress < 1) {
      frames.set(node, requestAnimationFrame(step))
    } else {
      node.textContent = formatter(target)
      node.dataset.animatedValue = String(target)
      frames.delete(node)
    }
  }

  frames.set(node, requestAnimationFrame(step))
}

export function toast(message, { tone = 'default', actionLabel = '', onAction = null, duration = 5200 } = {}) {
  const region = document.getElementById('toasts')
  if (!region) return

  const item = document.createElement('div')
  item.className = `toast toast--${tone}`

  const text = document.createElement('p')
  text.className = 'toast__text'
  text.textContent = message

  item.append(text)

  if (actionLabel && onAction) {
    const action = document.createElement('button')
    action.type = 'button'
    action.className = 'toast__action'
    action.textContent = actionLabel
    action.addEventListener('click', () => {
      onAction()
      item.remove()
    })
    item.append(action)
  }

  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'toast__close'
  close.setAttribute('aria-label', 'Cerrar aviso')
  close.innerHTML =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  close.addEventListener('click', () => item.remove())
  item.append(close)

  region.append(item)

  let timer = window.setTimeout(() => item.remove(), duration)
  const hold = () => window.clearTimeout(timer)
  const release = () => {
    timer = window.setTimeout(() => item.remove(), 2400)
  }

  item.addEventListener('mouseenter', hold)
  item.addEventListener('focusin', hold)
  item.addEventListener('mouseleave', release)
  item.addEventListener('focusout', release)
}

export function initReveals() {
  const items = [...document.querySelectorAll('.reveal')]
  if (!items.length) return

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((node) => node.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
  )

  items.forEach((node) => observer.observe(node))
}

export function initHeader() {
  const header = document.getElementById('site-header')
  if (!header) return

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12)
  }

  update()
  window.addEventListener('scroll', update, { passive: true })
}

export function initYear() {
  const node = document.getElementById('year')
  if (node) node.textContent = String(new Date().getFullYear())
}

export function openDialog(dialog) {
  const element = typeof dialog === 'string' ? document.getElementById(dialog) : dialog
  if (!element) return null

  if (typeof element.showModal === 'function') {
    if (!element.open) element.showModal()
  } else {
    element.setAttribute('open', '')
  }

  return element
}

export function closeDialog(dialog) {
  const element = typeof dialog === 'string' ? document.getElementById(dialog) : dialog
  if (!element) return

  if (typeof element.close === 'function') {
    element.close()
  } else {
    element.removeAttribute('open')
  }
}

export function initDialogs() {
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog(dialog)
    })

    dialog.querySelectorAll('[data-dialog-close]').forEach((button) => {
      button.addEventListener('click', () => closeDialog(dialog))
    })
  }
}

export function initCursor() {
  if (prefersReducedMotion()) return
  if (!window.matchMedia('(pointer: fine)').matches) return

  const ring = document.querySelector('.cursor-ring')
  if (!ring) return

  const interactive = 'a, button, input, select, textarea, label, summary, [contenteditable="true"]'
  let targetX = window.innerWidth / 2
  let targetY = window.innerHeight / 2
  let x = targetX
  let y = targetY
  let scale = 1
  let targetScale = 1
  let visible = false

  document.addEventListener('mousemove', (event) => {
    targetX = event.clientX
    targetY = event.clientY

    if (!visible) {
      visible = true
      x = targetX
      y = targetY
      ring.classList.add('is-active')
    }
  })

  document.addEventListener('mouseover', (event) => {
    const over = event.target instanceof Element && Boolean(event.target.closest(interactive))
    targetScale = over ? 1.8 : 1
    ring.classList.toggle('is-over', over)
  })

  document.addEventListener('mouseleave', () => {
    visible = false
    ring.classList.remove('is-active')
  })

  const loop = () => {
    x += (targetX - x) * 0.2
    y += (targetY - y) * 0.2
    scale += (targetScale - scale) * 0.18
    ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
    requestAnimationFrame(loop)
  }

  requestAnimationFrame(loop)
}

export function announce(message, tone = 'default') {
  toast(message, { tone })
}
