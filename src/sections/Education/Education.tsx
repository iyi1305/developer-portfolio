import { GraduationCap } from 'lucide-react'
import './Education.css'

function Education() {
  return (
    <section
      id="education"
      className="education section"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <header className="education-header">
          <span className="eyebrow">Education</span>

          <h2 id="education-heading" className="education-heading">
            A foundation in software engineering.
          </h2>
        </header>

        <article
          className="education-card education-degree"
          aria-labelledby="degree-heading"
        >
          <div className="education-icon">
            <GraduationCap size={36} aria-hidden="true" />
          </div>

          <div>
            <p className="education-label">
              University of Guelph
            </p>

            <h3 id="degree-heading">
              Bachelor of Computing
            </h3>

            <p className="education-program">
              Software Engineering · Honours, Co-op
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Education
