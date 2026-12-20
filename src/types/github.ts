export interface GitHubProfile {
    login: string
    html_url: string
    public_repos: number
    followers: number
    following: number
    avatar_url: string
    bio: string | null
  }

  export interface GitHubProfileState {
    profile: GitHubProfile | null
    loading: boolean
    error: string | null
  }
