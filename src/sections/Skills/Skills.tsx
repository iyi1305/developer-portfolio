import { useState } from 'react'

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react'

import { Check } from 'lucide-react'

import { skillCategories } from '../../data/skills'

import './Skills.css'

function Skills() {
  const [activeCategory, setActiveCategory] = useState(
    skillCategories[0].id
  )

  const reduceMotion = useReducedMotion()

  const selectedCategory =
    skillCategories.find(
      (category) => category.id === activeCategory
    ) ?? skillCategories[0]

  const CategoryIcon = selectedCategory.icon

  return (
    <section
      id="skills"
      className="skills section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <motion.div
          className="skills-header"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">
            How I contribute
          </span>

          <h2
            id="skills-heading"
            className="skills-heading"
          >
            My technical
            <span className="text-primary">
              {' '}toolbox.
            </span>
          </h2>
        </motion.div>

        <div
          className="skills-filters"
          role="group"
          aria-label="Filter skills by category"
        >
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`skills-filter ${
                activeCategory === category.id
                  ? 'skills-filter-active'
                  : ''
              }`}
              aria-pressed={activeCategory === category.id}
              aria-controls="skills-panel"
              onClick={() => setActiveCategory(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div
          id="skills-panel"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory.id}
              className={`skills-panel skills-panel-${selectedCategory.colour}`}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -8,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
            >
              <div className="skills-panel-header">
                <div className="skills-panel-icon">
                  <CategoryIcon
                    size={32}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="skills-panel-heading">
                    {selectedCategory.heading}
                  </h3>

                  <p className="skills-panel-description">
                    {selectedCategory.description}
                  </p>
                </div>
              </div>

              <ul className="skills-grid">
                {selectedCategory.skills.map(
                  (skill, index) => (
                    <motion.li
                      key={skill}
                      className="skill-item"
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 8 }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.2,
                        delay: reduceMotion ? 0 : index * 0.025,
                      }}
                    >
                      <span className="skill-check">
                        <Check
                          size={17}
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      </span>

                      <span>{skill}</span>
                    </motion.li>
                  )
                )}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default Skills
