import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, FileText } from 'lucide-react'

import './Resume.css'

interface ResumeProps {
  onOpenResume: () => void
}

const highlights = [
  {
    value: '20 months',
    description: 'Technical and analytical experience',
  },
  {
    value: '3 roles',
    description: 'Across business systems, IT and research',
  },
  {
    value: 'B.Comp.',
    description: 'Software Engineering, Honours Co-op',
  },
]

function Resume({ onOpenResume }: ResumeProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="resume"
      className="resume-section"
      aria-labelledby="resume-heading"
    >
      <div className="container">
        <motion.div
          className="resume-summary"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.5,
          }}
        >
          <div className="resume-summary-content">
            <span className="eyebrow">
              The 60-second brief
            </span>

            <h2
              id="resume-heading"
              className="resume-summary-heading"
            >
              The essentials, upfront.
            </h2>

            <div className="resume-highlights">
              {highlights.map((highlight) => (
                <div
                  key={highlight.value}
                  className="resume-highlight"
                >
                  <strong>
                    {highlight.value}
                  </strong>

                  <p>
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-summary-action">
            <FileText
              size={32}
              strokeWidth={2}
              aria-hidden="true"
            />

            <h3>
              Need the one-page version?
            </h3>

            <p>
              Read my résumé in full or save a copy
              for later.
            </p>

            <button
              type="button"
              className="btn btn-secondary resume-open-button"
              onClick={onOpenResume}
            >
              Open résumé
              <ArrowRight
                size={20}
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume
