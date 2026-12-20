import { motion, useReducedMotion } from 'motion/react'
import { CodeXml, Database, Workflow } from 'lucide-react'

import './About.css'

const focusAreas = [
  {
    id: 'development',
    title: 'Build software',
    description:
      'I enjoy turning ideas into working applications, from designing backend logic to building interfaces that feel intuitive to use.',
    icon: CodeXml,
    colour: 'lavender',
  },
  {
    id: 'data',
    title: 'Explore data',
    description:
      'I like working with databases, investigating inconsistencies and finding patterns that help people make better decisions.',
    icon: Database,
    colour: 'lime',
  },
  {
    id: 'systems',
    title: 'Understand systems',
    description:
      'I look at how people, processes and technology interact to understand where things break down and how they can work better.',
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
            A technical foundation with a curious mind.
          </h2>

          <p className="about-description">
            My interest in technology has taken me from writing
            code in university labs to investigating financial
            data in a manufacturing company and organizing
            international research agreements.
          </p>

          <p className="about-description">
            Along the way, I’ve found that my favourite part of
            any project is figuring out how things fit together,
            asking questions and building something that makes
            someone's work a little easier.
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
