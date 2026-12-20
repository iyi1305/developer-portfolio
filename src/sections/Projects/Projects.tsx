import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import ProjectCard from '../../components/ui/ProjectCard/ProjectCard'
import ProjectModal from '../../components/ui/ProjectModal/ProjectModal'

import { projects } from '../../data/projects'

import type { Project } from '../../types/project'

import './Projects.css'

function Projects() {
  const reduceMotion = useReducedMotion()

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null)

  return (
    <section
      id="projects"
      className="projects section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <motion.div
          className="projects-header"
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
          transition={{
            duration: 0.6,
          }}
        >
          <span className="eyebrow">
            Selected work
          </span>

          <h2
            id="projects-heading"
            className="projects-heading"
          >
            Things I've built
            <br />
            <span className="text-primary">
              and what's next.
            </span>
          </h2>

          <p className="projects-description">
            A collection of individual and collaborative projects
            exploring software engineering, database systems,
            data science and mathematical optimization.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

export default Projects
