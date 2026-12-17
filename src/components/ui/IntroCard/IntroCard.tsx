import { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  MapPin,
  Sparkle,
  ArrowRight,
  Code2,
  Database,
} from 'lucide-react'

import './IntroCard.css'

function IntroCard() {
  const [showTechnical, setShowTechnical] = useState(false)
  const reduceMotion = useReducedMotion()

  return (
    <motion.aside
      className="intro-card-wrapper"
      aria-label="Professional introduction"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 40, rotate: 3 }
      }
      animate={{
        opacity: 1,
        y: 0,
        rotate: 0,
      }}
      transition={{
        duration: 0.7,
        delay: 0.25,
        ease: 'easeOut',
      }}
    >
      <div
        className="intro-sticker sticker-coral"
        aria-hidden="true"
      >
        CODE + DATA
      </div>

      <div
        className="intro-sticker sticker-yellow"
        aria-hidden="true"
      >
        <Sparkle size={24} fill="currentColor" />
      </div>

      <div
        className="intro-sticker sticker-lime"
        aria-hidden="true"
      >
        B.COMP '27
      </div>

      <div className="intro-card">
        <div className="intro-card-header">
          <span className="intro-card-label">
            {showTechnical
              ? 'THE TECH STACK'
              : 'THE QUICK BRIEF'}
          </span>

          <span className="intro-card-initials">
            IS
          </span>
        </div>

        <div aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={showTechnical ? 'technical' : 'professional'}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: 15 }
              }
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -15,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="intro-card-content"
            >
              {showTechnical ? (
                <>
                  <h2 className="intro-card-heading">
                    From backend logic to data-driven
                    applications.
                  </h2>

                  <div className="intro-card-stats">
                    <div className="intro-stat intro-stat-light">
                      <Code2
                        size={30}
                        aria-hidden="true"
                      />

                      <strong>
                        Software Development
                      </strong>

                      <span>
                        Java, Python, C, React, TypeScript
                      </span>
                    </div>

                    <div className="intro-stat intro-stat-lime">
                      <Database
                        size={30}
                        aria-hidden="true"
                      />

                      <strong>
                        Data & Analytics
                      </strong>

                      <span>
                        SQL, PostgreSQL, SQL Server, Power BI
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="intro-card-heading">
                    Curious about how things work. Always
                    looking for ways to improve them.
                  </h2>

                  <div className="intro-card-stats">
                    <div className="intro-stat intro-stat-light">
                      <span className="intro-stat-number">
                        20
                      </span>

                      <strong>
                        months of professional experience
                      </strong>

                      <span>
                        Across IT, research and business systems
                      </span>
                    </div>

                    <div className="intro-stat intro-stat-lime">
                      <MapPin
                        size={28}
                        aria-hidden="true"
                      />

                      <strong>
                        Ontario, Canada
                      </strong>

                      <span>
                        University of Guelph
                      </span>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="intro-card-toggle"
          onClick={() => setShowTechnical(!showTechnical)}
        >
          {showTechnical
            ? 'Back to my introduction'
            : 'Explore my technical side'}

          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </motion.aside>
  )
}

export default IntroCard
