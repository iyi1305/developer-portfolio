import { useEffect, useState } from 'react'

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main section[id]')
    )

    if (sections.length === 0) return

    let animationFrame = 0

    function updateActiveSection() {
      animationFrame = 0

      const viewportHeight = window.innerHeight

      const activationPoint = Math.min(
        viewportHeight * 0.35,
        240
      )

      const isAtBottom =
        window.scrollY + viewportHeight >=
        document.documentElement.scrollHeight - 5

      if (isAtBottom) {
        setActiveSection('contact')
        return
      }

      let currentSection = ''

      for (const section of sections) {
        const { top, bottom } =
          section.getBoundingClientRect()

        if (
          top <= activationPoint &&
          bottom > activationPoint
        ) {
          currentSection = section.id
        }
      }

      setActiveSection(currentSection)
    }

    function scheduleUpdate() {
      if (animationFrame !== 0) return

      animationFrame = window.requestAnimationFrame(
        updateActiveSection
      )
    }

    scheduleUpdate()

    window.addEventListener('scroll', scheduleUpdate, {
      passive: true,
    })

    window.addEventListener('resize', scheduleUpdate)

    const resizeObserver = new ResizeObserver(
      scheduleUpdate
    )

    sections.forEach((section) => {
      resizeObserver.observe(section)
    })

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)

      window.removeEventListener('resize', scheduleUpdate)

      window.cancelAnimationFrame(animationFrame)

      resizeObserver.disconnect()
    }
  }, [])

  return activeSection
}

export default useActiveSection
