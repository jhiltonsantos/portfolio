import { gsap } from 'gsap'

interface CardsRevealOptions {
  // Offset the cards travel from.
  from?: { x: number, y: number }
  // Mobile only: which way a card has to leave the screen to replay on its next entry.
  // 'below' keeps already read cards visible; 'both' is for content at the top of the
  // page, which can only ever leave through the top.
  replay?: 'below' | 'both'
}

// Slides a section's cards into place, every time they are reached.
// `[data-reveal-card]` marks each card's wrapper: the wrapper stays still (so it can
// be observed reliably) and its first child is what moves.
export function useCardsReveal(sectionId: string, options: CardsRevealOptions = {}) {
  const { from = { x: 0, y: 48 }, replay = 'below' } = options
  const hiddenState = { ...from, opacity: 0 }
  const store = useNavigationStore()
  let mm: gsap.MatchMedia | undefined

  onMounted(() => {
    if (prefersReducedMotion()) return

    const wrappers = gsap.utils.toArray<HTMLElement>(`#${sectionId} [data-reveal-card]`)
    const cards = wrappers.map(wrapper => wrapper.firstElementChild).filter(card => card !== null)
    if (!cards.length) return

    function hide(targets: Element | Element[]) {
      gsap.killTweensOf(targets)
      gsap.set(targets, hiddenState)
    }

    // One tween per card instead of a single staggered one, so hide() can cancel a
    // card in mid-animation without the others' tween bringing it back.
    function play(targets: Element[], delay = 0) {
      targets.forEach((target, index) => {
        gsap.fromTo(target, hiddenState, {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: delay + index * 0.12,
          ease: 'power3.out',
          overwrite: true,
          // Leftover transforms can blur the 1px cell borders.
          clearProps: 'transform,opacity'
        })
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
        const entering: Element[] = []
        for (const entry of entries) {
          const card = entry.target.firstElementChild
          if (!card) continue

          if (entry.intersectionRatio >= 0.25 && hidden.has(card)) {
            hidden.delete(card)
            entering.push(card)
          } else if (!entry.isIntersecting && (replay === 'both' || entry.boundingClientRect.top > 0)) {
            hidden.add(card)
            hide(card)
          }
        }
        if (entering.length) play(entering)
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
