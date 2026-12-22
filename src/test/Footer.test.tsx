import {
    describe,
    expect,
    it,
  } from 'vitest'

  import {
    render,
    screen,
  } from '@testing-library/react'

  import Footer from '../components/layout/Footer/Footer'

  describe('Footer', () => {
    it('renders the footer landmark', () => {
      render(<Footer />)

      expect(
        screen.getByRole('contentinfo')
      ).toBeInTheDocument()
    })

    it('displays the current copyright year', () => {
      render(<Footer />)

      const currentYear = new Date().getFullYear()

      expect(
        screen.getByText(
          new RegExp(`© ${currentYear}`)
        )
      ).toBeInTheDocument()
    })

    it('provides navigation back to the home section', () => {
      render(<Footer />)

      expect(
        screen.getByRole('link', {
          name: /back to top/i,
        })
      ).toHaveAttribute('href', '#home')
    })

    it('links to the portfolio source code', () => {
      render(<Footer />)

      expect(
        screen.getByRole('link', {
          name: /view source code/i,
        })
      ).toHaveAttribute(
        'href',
        'https://github.com/iyi1305/developer-portfolio'
      )
    })

    it('provides navigation to major portfolio sections', () => {
      render(<Footer />)

      const sections = [
        'About',
        'Projects',
        'Experience',
        'Skills',
        'Education',
        'Contact',
      ]

      sections.forEach((section) => {
        expect(
          screen.getByRole('link', {
            name: section,
          })
        ).toHaveAttribute(
          'href',
          `#${section.toLowerCase()}`
        )
      })
    })
  })
