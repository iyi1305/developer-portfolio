import { useEffect, useRef } from 'react'

import {
  X,
  ArrowUpRight,
  Lightbulb,
  Layers,
  Code2,
  Target,
  Route,
  Check,
} from 'lucide-react'

import type { Project } from '../../../types/project'
import { projectDetails } from '../../../data/projectDetails'

import './ProjectModal.css'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const details = projectDetails[project.id]
  const Icon = project.icon
  const isPlanned = project.status === 'Planned'

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    const previousOverflow = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="project-modal-inner">
        <div
          className={`modal-header modal-header-${project.colour}`}
        >
          <div className="modal-header-top">
            <Icon size={36} aria-hidden="true" />

            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <span className="modal-category">
            {project.category}
          </span>

          <h2
            id="project-modal-title"
            className="modal-title"
          >
            {project.title}
          </h2>

          <div className="modal-metadata">
            <span>{project.status}</span>
            <span>{project.projectType} Project</span>
            <span>{project.year}</span>
          </div>
        </div>

        <div className="modal-body">
          <section className="modal-section">
            <h3>
              <Target size={25} aria-hidden="true" />
              The problem
            </h3>

            <p>{details.problem}</p>
          </section>

          <section className="modal-section">
            <h3>
              <Lightbulb size={25} aria-hidden="true" />

              {isPlanned
                ? 'Proposed solution'
                : 'The approach'}
            </h3>

            <p>{details.approach}</p>
          </section>

          <section className="modal-section">
            <h3>
              <Layers size={25} aria-hidden="true" />

              {isPlanned
                ? 'Proposed architecture'
                : 'System architecture'}
            </h3>

            <ul className="modal-list">
              {details.architecture.map((item) => (
                <li key={item}>
                  <span className="modal-bullet" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="modal-section">
            <h3>
              <Code2 size={25} aria-hidden="true" />

              {isPlanned
                ? 'Planned implementation'
                : 'My contributions'}
            </h3>

            <ul className="modal-list">
              {details.contributions.map((item) => (
                <li key={item}>
                  {isPlanned ? (
                    <span className="modal-bullet" />
                  ) : (
                    <span className="modal-check">
                      <Check
                        size={15}
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                  )}

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {details.roadmap.length > 0 && (
            <section className="modal-section">
              <h3>
                <Route size={25} aria-hidden="true" />
                Development roadmap
              </h3>

              <ol className="modal-roadmap">
                {details.roadmap.map((item, index) => (
                  <li key={item}>
                    <span className="roadmap-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="modal-section">
            <h3>
              {isPlanned
                ? 'Planned technology stack'
                : 'Technology stack'}
            </h3>

            <ul className="modal-technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </section>

          <div className="modal-footer">
            {project.githubUrl && (
              <a
                className="btn btn-primary"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub repository

                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                />
              </a>
            )}

            {project.liveUrl && (
              <a
                className="btn btn-secondary"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live demo

                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                />
              </a>
            )}

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Back to projects
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default ProjectModal
