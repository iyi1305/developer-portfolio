import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Sparkles,
} from 'lucide-react'

import IntroCard from '../../components/ui/IntroCard/IntroCard'
import './Hero.css'

function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-heading"
    >
      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.65,
            ease: 'easeOut',
          }}
        >
          <div className="badge hero-badge">
            <Sparkles size={18} aria-hidden="true" />
            Class of 2027
          </div>

          <h1 id="hero-heading" className="hero-heading">
            Software engineer.
            <br />
            <span className="text-primary">
              Problem solver.
            </span>
          </h1>

          <p className="hero-description">
            I'm <strong>Iyioluwa Shofowora</strong>, a
            final-year Software Engineering student at the
            University of Guelph who enjoys building applications,
            working with data and understanding how complex
            systems come together.
          </p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="btn btn-primary"
            >
              Explore my work
              <ArrowDown size={20} aria-hidden="true" />
            </a>

            <a
              href="mailto:iyioluwashofowora@gmail.com"
              className="btn btn-secondary"
            >
              <Mail size={19} aria-hidden="true" />
              Get in touch
            </a>
          </div>

          <a
            href="https://www.linkedin.com/in/iyioluwa/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-linkedin"
          >
            <span>Let's connect on LinkedIn</span>

            <ArrowUpRight
              size={20}
              aria-hidden="true"
            />
          </a>
        </motion.div>

        <IntroCard />
      </div>
    </section>
  )
}

export default Hero
