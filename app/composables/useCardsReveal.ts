import { gsap } from 'gsap'

const HIDDEN = { y: 48, opacity: 0 }

// Slides a section's cards up from below, every time they are reached.
// `[data-reveal-card]` marks each card's wrapper: the wrapper stays still (so it can
// be observed reliably) and its first child is what moves.
export function useCardsReveal(sectionId: string) {
  const store = useNavigationStore()
  let mm: gsap.MatchMedia | undefined

  onMounted(() => {
    if (prefersReducedMotion()) return

    const wrappers = gsap.utils.toArray<HTMLElement>(`#${sectionId} [data-reveal-card]`)
    const cards = wrappers.map(wrapper => wrapper.firstElementChild).filter(card => card !== null)
    if (!cards.length) return

    function hide(targets: Element | Element[]) {
      gsap.killTweensOf(targets)
      gsap.set(targets, HIDDEN)
    }

    function play(targets: Element | Element[], delay = 0) {
      gsap.fromTo(targets, HIDDEN, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay,
        stagger: 0.12,
        ease: 'power3.out',
        overwrite: true,
        // Leftover transforms can blur the 1px cell borders.
        clearProps: 'transform,opacity'
      })
    }

    // Tweens created inside callbacks are not tracked by matchMedia's own revert.
    function reset() {
      gsap.killTweensOf(cards)
      gsap.set(cards, { clearProps: 'transform,opacity' })
    }

    mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const isActive = () => store.sections[store.currentIndex]?.id === sectionId

      hide(cards)
      if (isActive()) play(cards)

      const stopActive = watch(isActive, (active) => {
        if (active) play(cards, 0.5)
      })
      // Hide only once the scroll away has finished, so cards don't vanish in view.
      const stopAnimating = watch(() => store.isAnimating, (animating) => {
        if (!animating && !isActive()) hide(cards)
      })

      return () => {
        stopActive()
        stopAnimating()
        reset()
      }
    })

    mm.add('(max-width: 767px)', () => {
      const hidden = new Set<Element>(cards)
      hide(cards)

      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const card = entry.target.firstElementChild
          if (!card) continue

          if (entry.intersectionRatio >= 0.25 && hidden.has(card)) {
            hidden.delete(card)
            play(card)
          } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
            // Left through the bottom: replay on the next way down.
            hidden.add(card)
            hide(card)
          }
        }
      }, { threshold: [0, 0.25] })

      for (const wrapper of wrappers) observer.observe(wrapper)

      return () => {
        observer.disconnect()
        reset()
      }
    })
  })

  onUnmounted(() => mm?.revert())
}
