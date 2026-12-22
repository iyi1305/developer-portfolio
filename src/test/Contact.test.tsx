import {
    describe,
    expect,
    it,
    vi,
  } from 'vitest'

  import {
    render,
    screen,
  } from '@testing-library/react'

  import userEvent from '@testing-library/user-event'

  import Contact from '../sections/Contact/Contact'

  describe('Contact section', () => {
    it('renders the contact heading', () => {
      render(<Contact />)

      expect(
        screen.getByRole('heading', {
          name: /let's build something useful/i,
        })
      ).toBeInTheDocument()
    })

    it('provides the correct email link', () => {
      render(<Contact />)

      const emailLink = screen.getByRole('link', {
        name: /start a conversation/i,
      })

      expect(emailLink).toHaveAttribute(
        'href',
        'mailto:iyioluwashofowora@gmail.com'
      )
    })

    it('copies the email address to the clipboard', async () => {
      const user = userEvent.setup()

      render(<Contact />)

      const copyButton = screen.getByRole('button', {
        name: /copy email/i,
      })

      await user.click(copyButton)

      expect(
        await navigator.clipboard.readText()
      ).toBe('iyioluwashofowora@gmail.com')

      expect(
        screen.getByRole('button', {
          name: /email copied/i,
        })
      ).toBeInTheDocument()
    })

    it('provides feedback when clipboard access fails', async () => {
      const user = userEvent.setup()

      const clipboardSpy = vi
        .spyOn(navigator.clipboard, 'writeText')
        .mockRejectedValueOnce(
          new Error('Clipboard unavailable')
        )

      try {
        render(<Contact />)

        await user.click(
          screen.getByRole('button', {
            name: /copy email/i,
          })
        )

        expect(
          await screen.findByText(
            /please select and copy/i
          )
        ).toBeInTheDocument()
      } finally {
        clipboardSpy.mockRestore()
      }
    })

    it('links to the correct GitHub profile', () => {
      render(<Contact />)

      expect(
        screen.getByRole('link', {
          name: /github/i,
        })
      ).toHaveAttribute(
        'href',
        'https://github.com/iyi1305'
      )
    })

    it('links to the correct LinkedIn profile', () => {
      render(<Contact />)

      expect(
        screen.getByRole('link', {
          name: /linkedin/i,
        })
      ).toHaveAttribute(
        'href',
        'https://www.linkedin.com/in/iyioluwa/'
      )
    })
  })
