// Delegated pointer effects work for all pages, including filtered / dynamic cards.
// One RAF at a time; touch and reduced-motion users do not get tilt.
const surfaces = '.clear-glass,.nav-shell,.mobile-link,.nav-link,.menu-toggle,.btn,.chip-btn,.search-box,.copy-btn,.tab,.to-top,.hero-copy,.hero-meta>div,.portrait-frame,.index-item,.page-head,.class-head,.contact-head,.report-hero,.class-stat,.student-card,.student-avatar,.profile-body,.fact-row,.school-panel,.social-card,.social-icon,.meta-block,.message-card,.field input,.field textarea,.social-open,.wa-copy,.btn-scroll,.chapter-list li,.section,.mini-card,.identity-item,.stat-item,.culture-item,.tech-item,.timeline-body,.timeline-dot,.chapter-no,.closing-card,.chip-list li,.hero-chips span,.product-chip,.archive-hero,.archive-card,.archive-image,.archive-dialog,.archive-number,.archive-copy,.shelf-card,.shelf-cover,.shelf-cover-type,.shelf-quote,.shelf-mark>span,.placeholder-frame,.empty-state,.dialog-close,.side-card,.pager-link,.footer-grid>div,.footer-bottom,.progress-bar-bg'
const tiltCards = '.student-card,.index-item,.mini-card,.archive-card,.shelf-card,.tech-item,.culture-item,.social-card,.class-stat,.pager-link'
export function installLiquidGlass() {
  const root = document.getElementById('app')
  if (!root) return
  const fine = matchMedia('(hover:hover) and (pointer:fine)')
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const scan = () => {
    for (const node of root.querySelectorAll<HTMLElement>(surfaces)) {
      node.classList.add('glass-reactive')
      if (node.matches(tiltCards)) node.classList.add('glass-tilt')
    }
  }
  scan()
  const observer = new MutationObserver(scan)
  observer.observe(root,{childList:true,subtree:true})
  let frame = 0
  let current: HTMLElement | null = null
  let currentCard: HTMLElement | null = null
  function reset(el: HTMLElement | null) {
    if (!el) return
    for (const property of ['--light-x','--light-y','--tilt-axis-x','--tilt-axis-y','--tilt-angle']) el.style.removeProperty(property)
  }
  function clear() { if(frame) cancelAnimationFrame(frame);frame=0;reset(current);reset(currentCard);current=null;currentCard=null }
  function move(event: PointerEvent) {
    if (!fine.matches || reduced.matches || event.pointerType === 'touch') { clear();return }
    const target = event.target instanceof Element ? event.target : null
    const next = target?.closest<HTMLElement>('.glass-reactive') ?? null
    const card = target?.closest<HTMLElement>('.glass-tilt') ?? null
    if(next!==current) {reset(current);current=next}
    if(card!==currentCard) {reset(currentCard);currentCard=card}
    if(frame) cancelAnimationFrame(frame)
    const {clientX:x,clientY:y}=event
    frame=requestAnimationFrame(()=>{
      frame=0
      if(current && current.isConnected) {
        const r=current.getBoundingClientRect(); if(r.width&&r.height){current.style.setProperty('--light-x',`${Math.max(0,Math.min(100,(x-r.left)/r.width*100))}%`);current.style.setProperty('--light-y',`${Math.max(0,Math.min(100,(y-r.top)/r.height*100))}%`)}
      }
      if(currentCard && currentCard.isConnected) {
        const r=currentCard.getBoundingClientRect(); if(!r.width||!r.height)return
        const dx=Math.max(-1,Math.min(1,(x-r.left)/r.width*2-1)),dy=Math.max(-1,Math.min(1,(y-r.top)/r.height*2-1));
        currentCard.style.setProperty('--tilt-axis-x',String(-dy));currentCard.style.setProperty('--tilt-axis-y',String(dx));currentCard.style.setProperty('--tilt-angle',`${Math.min(4,Math.hypot(dx,dy)*3)}deg`)
      }
    })
  }
  root.addEventListener('pointermove',move,{passive:true})
  root.addEventListener('pointerleave',clear)
  window.addEventListener('blur',clear)
  reduced.addEventListener('change',clear)
  return () => {clear();observer.disconnect();root.removeEventListener('pointermove',move);root.removeEventListener('pointerleave',clear);window.removeEventListener('blur',clear);reduced.removeEventListener('change',clear)}
}
