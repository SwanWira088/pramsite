import type { Directive } from 'vue'
const observers = new WeakMap<HTMLElement, IntersectionObserver>()
export const reveal: Directive<HTMLElement, number> = {
  mounted(el, binding) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('reveal')
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        el.style.transitionDelay = `${Math.min(Number(binding.value) || 0, 250)}ms`
        el.classList.add('is-visible')
        el.addEventListener('transitionend', () => { el.style.transitionDelay = '' }, { once: true })
        observer.disconnect()
      }
    }, { threshold: 0.06 })
    observers.set(el, observer)
    observer.observe(el)
  },
  unmounted(el) { observers.get(el)?.disconnect(); observers.delete(el) }
}
