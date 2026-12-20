import { motion, useReducedMotion } from 'motion/react'

import {
  ArrowUpRight,
  BookOpen,
  Users,
} from 'lucide-react'

import { FaGithub } from 'react-icons/fa'

import { useGitHubProfile } from '../../hooks/useGitHubProfile'

import './GitHub.css'

function GitHub() {
  const { profile, loading, error } = useGitHubProfile()

  const reduceMotion = useReducedMotion()

  const repositoryUrl =
    'https://github.com/iyi1305?tab=repositories'

  return (
    <section
      id="github"
      className="github-section"
      aria-labelledby="github-heading"
    >
      <div className="container">
        <motion.div
          className="github-banner"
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
            duration: 0.5,
            ease: 'easeOut',
          }}
        >
          <div className="github-icon">
            <FaGithub
              size={34}
              aria-hidden="true"
            />
          </div>

          <div className="github-content">
            <h2
              id="github-heading"
              className="github-heading"
            >
              The code is part of the story.
            </h2>

            <p className="github-description">
              Explore my public repositories, follow the
              development of my projects and see how my
              work evolves through individual commits
              and pull requests.
            </p>

            {loading && (
              <div
                className="github-loading"
                aria-label="Loading GitHub statistics"
                role="status"
              >
                <span />
                <span />
              </div>
            )}

            {profile && !loading && !error && (
              <div className="github-stats">
                <span className="github-stat">
                  <BookOpen
                    size={17}
                    aria-hidden="true"
                  />

                  {profile.public_repos} public repositories
                </span>

                <span className="github-stat">
                  <Users
                    size={17}
                    aria-hidden="true"
                  />

                  {profile.followers}{' '}
                  {profile.followers === 1
                    ? 'follower'
                    : 'followers'}
                </span>
              </div>
            )}

            {error && (
              <a
                href="https://github.com/iyi1305"
                target="_blank"
                rel="noopener noreferrer"
                className="github-profile-link"
              >
                @iyi1305
              </a>
            )}
          </div>

          <a
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary github-button"
          >
            Browse repositories

            <ArrowUpRight
              size={21}
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default GitHub
