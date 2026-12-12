import { useEffect } from 'react'

export default function useScrollEntrance() {
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Only animate newly visible content. Direct links and keyboard focus stay usable.
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('enterSection')
        observer.unobserve(target)
      }
    })
    const elements = document.querySelectorAll('#work details, .blockSection h2, .gridCards article, #about .portrait, #contact .inlineLink')
    elements.forEach(el => {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el)
    })
    return () => {
      observer.disconnect()
      elements.forEach(el => el.classList.remove('enterSection'))
    }
  }, [])
}
