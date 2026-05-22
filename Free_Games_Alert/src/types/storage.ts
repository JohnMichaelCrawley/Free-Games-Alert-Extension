export interface Game 
{
  id: string
  title: string
  url: string
}

export interface Source 
{
  title: string
  url: string
  enabled: boolean
}

export interface ExtensionStorage 
{
  recentGames?: Game[]
  wishlist?: string[]
  sources?: Source[]
  discordWebhook?: string
}