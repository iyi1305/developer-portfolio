import {
    describe,
    expect,
    it,
    vi,
  } from 'vitest'

  import {
    render,
    screen,
    waitFor,
    within,
  } from '@testing-library/react'

  import userEvent from '@testing-library/user-event'

  import Navbar from '../components/layout/Navbar/Navbar'

  describe('Navbar', () => {
    it('renders the main navigation landmark', () => {
      render(
        <Navbar onOpenResume={vi.fn()} />
      )

      expect(
        screen.getByRole('navigation', {
          name: /main navigation/i,
        })
      ).toBeInTheDocument()
    })

    it('provides a link to the home section', () => {
      render(
        <Navbar onOpenResume={vi.fn()} />
      )

      expect(
        screen.getByRole('link', {
          name: /iyioluwa shofowora home/i,
        })
      ).toHaveAttribute('href', '#home')
    })

    it('opens the resume viewer when requested', async () => {
      const user = userEvent.setup()

      const openResume = vi.fn()

      render(
        <Navbar onOpenResume={openResume} />
      )

      await user.click(
        screen.getByRole('button', {
          name: /résumé/i,
        })
      )

      expect(openResume).toHaveBeenCalledTimes(1)
    })

    it('opens the mobile navigation menu', async () => {
      const user = userEvent.setup()

      render(
        <Navbar onOpenResume={vi.fn()} />
      )

      const menuButton = screen.getByRole('button', {
        name: /open menu/i,
      })

      expect(menuButton).toHaveAttribute(
        'aria-expanded',
        'false'
      )

      await user.click(menuButton)

      expect(menuButton).toHaveAttribute(
        'aria-expanded',
        'true'
      )

      expect(
        screen.getByRole('navigation', {
          name: /mobile navigation/i,
        })
      ).toBeInTheDocument()
    })

    it('closes the mobile menu using Escape', async () => {
      const user = userEvent.setup()

      render(
        <Navbar onOpenResume={vi.fn()} />
      )

      const menuButton = screen.getByRole('button', {
        name: /open menu/i,
      })

      await user.click(menuButton)

      await user.keyboard('{Escape}')

      expect(menuButton).toHaveAttribute(
        'aria-expanded',
        'false'
      )

      expect(menuButton).toHaveFocus()
    })

    it('closes the mobile menu after selecting a link', async () => {
      const user = userEvent.setup()

      render(
        <Navbar onOpenResume={vi.fn()} />
      )

      const menuButton = screen.getByRole('button', {
        name: /open menu/i,
      })

      await user.click(menuButton)

      const mobileNavigation = screen.getByRole(
        'navigation',
        {
          name: /mobile navigation/i,
        }
      )

      await user.click(
        within(mobileNavigation).getByRole('link', {
          name: 'Projects',
        })
      )

      expect(menuButton).toHaveAttribute(
        'aria-expanded',
        'false'
      )

      await waitFor(() => {
        expect(
          screen.queryByRole('navigation', {
            name: /mobile navigation/i,
          })
        ).not.toBeInTheDocument()
      })
    })

    it('closes the menu when clicking outside', async () => {
      const user = userEvent.setup()

      render(
        <>
          <Navbar onOpenResume={vi.fn()} />

          <button type="button">
            Outside element
          </button>
        </>
      )

      const menuButton = screen.getByRole('button', {
        name: /open menu/i,
      })

      await user.click(menuButton)

      await user.click(
        screen.getByRole('button', {
          name: /outside element/i,
        })
      )

      expect(menuButton).toHaveAttribute(
        'aria-expanded',
        'false'
      )
    })
  })
