import type { Directive } from 'vue'

const clean = new WeakMap<HTMLElement, () => void>()
// Specular highlight follows the pointer, but never changes the material hue.
export const glass: Directive<HTMLElement> = {
  mounted(el) {
    el.classList.add('clear-glass')
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      el.style.setProperty('--light-x', `${(event.clientX - rect.left) / rect.width * 100}%`)
      el.style.setProperty('--light-y', `${(event.clientY - rect.top) / rect.height * 100}%`)
    }
    const reset = () => { el.style.removeProperty('--light-x'); el.style.removeProperty('--light-y') }
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerleave', reset)
    clean.set(el, () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset) })
  },
  unmounted(el) { clean.get(el)?.(); clean.delete(el) },
}

// Reveal text and content blocks that did not already have explicit v-reveal.
const pageObservers = new WeakMap<HTMLElement, { observer: IntersectionObserver, mutation: MutationObserver }>()
export const pageMotion: Directive<HTMLElement> = {
  mounted(el) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new WeakSet<Element>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('motion-visible')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.04 })
    const scan = () => {
      for (const item of el.querySelectorAll('h1,h2,h3,h4,p,figcaption,.fact-row,.identity-item,.stat-item,.culture-item,.timeline-item,.mini-card,.tech-item,.school-panel,.side-card,.point-list li,.chip-list li,.hero-chips span,.archive-copy,.shelf-copy,.social-actions,.meta-block,.field,.closing-card')) {
        if (seen.has(item) || item.classList.contains('reveal')) continue
        seen.add(item)
        item.classList.add('motion-item')
        observer.observe(item)
      }
    }
    scan()
    const mutation = new MutationObserver(scan)
    mutation.observe(el, { childList: true, subtree: true })
    pageObservers.set(el, { observer, mutation })
  },
  unmounted(el) { const item = pageObservers.get(el); item?.observer.disconnect(); item?.mutation.disconnect(); pageObservers.delete(el) },
}
