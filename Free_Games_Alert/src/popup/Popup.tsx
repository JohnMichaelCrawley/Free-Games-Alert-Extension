import ThemeToggle from "../components/ThemeToggle"
import { useEffect, useState } from "react"
import type { ExtensionStorage, Game } from "../types/storage"
import GameCard from "../components/GameCard"
import WishlistManager from "../components/WishlistManager"
import SourceManager from "../components/SourceManager"
import DiscordSettings from "../components/DiscordSettings"


export default function Popup() 
{
  const [games, setGames] = useState<Game[]>([])
  useEffect(() => {
    chrome.storage.local.get(["recentGames"], (data: ExtensionStorage) => {
      if (data.recentGames) {
        setGames(data.recentGames)
      }
    })
  }, [])
  return (
    <div className="popup">
    <div className="header">
      <h1>🎮 Free Games Alert</h1>
      <ThemeToggle />
    </div>
      <h2>Latest Free Games</h2>
      {games.length === 0 && (
        <p>No games yet. Waiting for poller...</p>
      )}
      {games.map(game => (
        <GameCard key={game.id} game={game} />
      ))}
      <WishlistManager />
      <SourceManager />
      <DiscordSettings />
    </div>
  )
}