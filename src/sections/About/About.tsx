import { motion, useReducedMotion } from 'motion/react'
import { CodeXml, Database, Workflow } from 'lucide-react'

import './About.css'

const focusAreas = [
    {
      id: 'development',
      title: 'Develop applications',
      description:
        'Build applications with structured logic, reusable components and responsive interfaces, connecting software design with practical user needs.',
      icon: CodeXml,
      colour: 'lavender',
    },
    {
      id: 'data',
      title: 'Work with data',
      description:
        'Use SQL, databases and reporting tools to organize information, investigate inconsistencies and support clearer business decisions.',
      icon: Database,
      colour: 'lime',
    },
    {
      id: 'systems',
      title: 'Connect business and technology',
      description:
        'Examine how processes, information and systems work together to define problems and identify practical improvements.',
      icon: Workflow,
      colour: 'coral',
    },
  ]

function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="about section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <motion.div
          className="about-header"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">
            A little about me
          </span>

          <h2 id="about-heading" className="about-heading">
  Software, data and systems. Connected by purpose.
</h2>

<p className="about-description">
  I bring a software engineering foundation and hands-on
  experience with enterprise financial systems, SQL, reporting
  and database organization. I connect technical detail with
  business context to investigate problems, structure information
  and develop practical solutions.
</p>

<p className="about-description">
  My work spans application development, financial data and
  research administration. Across these areas, I bring analytical
  thinking, clear communication and a focus on making systems
  easier to use, maintain and understand.
</p>
        </motion.div>

        <div className="about-grid">
          {focusAreas.map((area, index) => {
            const Icon = area.icon

            return (
              <motion.article
                key={area.id}
                className={`about-card about-card-${area.colour}`}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 40 }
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
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
              >
                <div className="about-card-icon">
                  <Icon
                    size={34}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>

                <div className="about-card-content">
                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
