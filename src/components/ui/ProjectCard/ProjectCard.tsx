import {
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    LoaderCircle,
    UserRound,
    UsersRound,
  } from 'lucide-react'

  import { motion, useReducedMotion } from 'motion/react'

  import type {
    Project,
    ProjectStatus,
  } from '../../../types/project'

  import './ProjectCard.css'

  interface ProjectCardProps {
    project: Project
    index: number
    onSelect?: (project: Project) => void
  }

  const statusConfig = {
    Completed: {
      icon: CheckCircle2,
      className: 'status-completed',
    },
    'In Development': {
      icon: LoaderCircle,
      className: 'status-development',
    },
    Planned: {
      icon: Clock3,
      className: 'status-planned',
    },
  } satisfies Record<
    ProjectStatus,
    {
      icon: typeof CheckCircle2
      className: string
    }
  >

  function ProjectCard({
    project,
    index,
    onSelect,
  }: ProjectCardProps) {
    const Icon = project.icon
    const reduceMotion = useReducedMotion()

    const projectNumber = String(index + 1).padStart(2, '0')

    const status = statusConfig[project.status]
    const StatusIcon = status.icon

    const ProjectTypeIcon =
      project.projectType === 'Team'
        ? UsersRound
        : UserRound

    return (
      <motion.article
        className="project-card"
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 35 }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.5,
          ease: 'easeOut',
        }}
      >
        <div
          className={`project-visual project-visual-${project.colour}`}
        >
          <div className="project-visual-header">
            <span className="project-number">
              Project {projectNumber}
            </span>

            <Icon
              size={25}
              strokeWidth={2}
              aria-hidden="true"
            />
          </div>

          <div
            className="project-illustration"
            aria-hidden="true"
          >
            <div className="project-layer project-layer-left" />

            <div className="project-layer project-layer-right" />

            <div className="project-layer project-layer-main">
              <Icon
                size={85}
                strokeWidth={1.6}
              />
            </div>
          </div>

          <div className="project-visual-footer">
            <span className="project-type">
              <ProjectTypeIcon
                size={17}
                aria-hidden="true"
              />

              {project.projectType} Project
            </span>

            <span className="project-year">
              {project.year}
            </span>
          </div>
        </div>

        <div className="project-content">
          <div className="project-content-main">
            <div className="project-meta">
              <span className="eyebrow project-category">
                {project.category}
              </span>

              <span
                className={`project-status ${status.className}`}
              >
                <StatusIcon
                  size={15}
                  strokeWidth={2.5}
                  aria-hidden="true"
                />

                {project.status}
              </span>
            </div>

            <h3 className="project-title">
              {project.title}
            </h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-stack">
              <span className="project-stack-label">
                {project.status === 'Planned'
                  ? 'Planned technology stack'
                  : 'Technology stack'}
              </span>

              <ul
                className="project-technologies"
                aria-label="Technologies and tools"
              >
                {project.technologies.map((technology) => (
                  <li
                    className="project-tech-badge"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="project-actions">
            {onSelect && (
              <button
                type="button"
                className="project-case-button"
                onClick={() => onSelect(project)}
                aria-label={`View details for ${project.title}`}
              >
                <span>
                  {project.status === 'Planned'
                    ? 'View project overview'
                    : 'Open the case study'}
                </span>

                <span className="project-arrow">
                  <ArrowUpRight
                    size={24}
                    aria-hidden="true"
                  />
                </span>
              </button>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
                aria-label={`View ${project.title} on GitHub`}
              >
                <span>View repository</span>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    )
  }

  export default ProjectCard
