/**
 * Scroll-triggered reveal directive (`v-reveal`).
 * Supports optional modifiers/values:
 *   v-reveal
 *   v-reveal="{ variant: 'scale', delay: 120 }"
 */
const revealDirective = {
  inserted(el, binding) {
    const options = typeof binding.value === 'object' && binding.value !== null
      ? binding.value
      : {}

    const variant = options.variant || 'up'
    const delay = Number(options.delay || 0)

    el.setAttribute('data-reveal', variant)
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-revealed')
            observer.unobserve(el)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px'
      }
    )

    el._revealObserver = observer
    observer.observe(el)
  },
  unbind(el) {
    if (el._revealObserver) {
      el._revealObserver.disconnect()
      delete el._revealObserver
    }
  }
}

export default revealDirective
