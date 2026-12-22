import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Sparkles,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

import './Contact.css'

const email = 'iyioluwashofowora@gmail.com'

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/iyioluwa/',
    icon: FaLinkedinIn,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/iyi1305',
    icon: FaGithub,
  },
]

type CopyStatus = 'idle' | 'success' | 'error'

function Contact() {
  const [copyStatus, setCopyStatus] =
    useState<CopyStatus>('idle')

  const timeoutRef = useRef<number | null>(null)

  const reduceMotion = useReducedMotion()

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  async function handleCopyEmail() {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
    }

    try {
      await navigator.clipboard.writeText(email)

      setCopyStatus('success')
    } catch {
      setCopyStatus('error')
    }

    timeoutRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
    }, 3000)
  }

  return (
    <section
      id="contact"
      className="contact section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <motion.div
          className="contact-card"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 35 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div
            className="contact-decoration"
            aria-hidden="true"
          >
            <div className="contact-orbit">
              <div className="contact-orbit-dot" />

              <Sparkles
                className="contact-sparkle"
                size={46}
                strokeWidth={1.8}
              />
            </div>
          </div>

          <div className="contact-content">
            <span className="contact-eyebrow">
              Your next teammate?
            </span>

            <h2
              id="contact-heading"
              className="contact-heading"
            >
              Let's build something useful.
            </h2>

            <p className="contact-description">
              I'm looking for opportunities to build software,
              work with data and improve the systems people
              rely on. If you're hiring, have a project in mind
              or simply want to connect, I'd love to hear from you.
            </p>

            <div className="contact-actions">
              <a
                href={`mailto:${email}`}
                className="btn btn-primary contact-action"
              >
                <Mail size={20} aria-hidden="true" />

                Start a conversation
              </a>

              <button
                type="button"
                className={`btn btn-secondary contact-action ${
                  copyStatus === 'success'
                    ? 'contact-copy-success'
                    : ''
                }`}
                onClick={handleCopyEmail}
              >
                {copyStatus === 'success' ? (
                  <Check size={20} aria-hidden="true" />
                ) : (
                  <Copy size={20} aria-hidden="true" />
                )}

                {copyStatus === 'success'
                  ? 'Email copied!'
                  : 'Copy email'}
              </button>
            </div>

            <div className="contact-email-wrapper">
              <a
                href={`mailto:${email}`}
                className="contact-email"
              >
                {email}
              </a>

              <span
                className="contact-feedback"
                role="status"
                aria-live="polite"
              >
                {copyStatus === 'success' &&
                  'Email copied to clipboard.'}

                {copyStatus === 'error' &&
                  'Please select and copy the email address above.'}
              </span>
            </div>

            <div className="contact-divider" />

            <div className="contact-socials">
              <span className="contact-socials-label">
                Find me online
              </span>

              <div className="contact-social-links">
                {socialLinks.map((social) => {
                  const Icon = social.icon

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                      aria-label={`${social.name} (opens in a new tab)`}
                    >
                      <Icon
                        size={19}
                        aria-hidden="true"
                      />

                      {social.name}

                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
