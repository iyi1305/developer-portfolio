import { ArrowUp, ArrowUpRight, Code2 } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

import './Footer.css'

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-identity">
            <a
              href="#home"
              className="footer-brand"
              aria-label="Iyioluwa Shofowora home"
            >
              <span className="footer-logo">
                IS
              </span>

              <span className="footer-name">
                Iyioluwa.
              </span>
            </a>

            <p className="footer-description">
              Software engineering, data and
              the systems that connect them.
            </p>
          </div>

          <nav
            className="footer-navigation"
            aria-label="Footer navigation"
          >
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="footer-link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-actions">
            <a
              href="https://github.com/iyi1305"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="GitHub profile"
            >
              <FaGithub size={22} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/iyioluwa/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="LinkedIn profile"
            >
              <FaLinkedinIn size={20} aria-hidden="true" />
            </a>

            <a
              href="#home"
              className="footer-back-top"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={23} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Iyioluwa Shofowora
          </p>

          <span className="footer-built">
            <Code2 size={17} aria-hidden="true" />

            Built with React & TypeScript
          </span>

          <a
            href="https://github.com/iyi1305/developer-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-source"
          >
            View source code

            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
