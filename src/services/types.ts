export interface IRepoGit {
  id: number
  name: string
  html_url: string
  homepage: string | null
  language: string | null
  description: string | null
  stargazers_count: number
  fork: boolean
}

export interface IUserGit {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  public_repos: number
  followers: number
}
