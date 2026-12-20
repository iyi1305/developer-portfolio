import { useEffect, useState } from 'react'

import type {
  GitHubProfile,
  GitHubProfileState,
} from '../types/github'

const GITHUB_USERNAME = 'iyi1305'

const GITHUB_API_URL =
  `https://api.github.com/users/${GITHUB_USERNAME}`

export function useGitHubProfile(): GitHubProfileState {
  const [profile, setProfile] =
    useState<GitHubProfile | null>(null)

  const [loading, setLoading] = useState(true)

  const [error, setError] =
    useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProfile() {
      try {
        const response = await fetch(GITHUB_API_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            `GitHub request failed: ${response.status}`
          )
        }

        const data: GitHubProfile = await response.json()

        if (!controller.signal.aborted) {
          setProfile(data)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to retrieve GitHub profile.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProfile()

    return () => {
      controller.abort()
    }
  }, [])

  return {
    profile,
    loading,
    error,
  }
}
