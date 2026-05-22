import { detectStore } from "../utils/detectStore"

export default function GameCard({ game }: any) {

  const store = detectStore(game.url)

  return (

    <div className="game-card">

      <img
        src={chrome.runtime.getURL(`icons/${store}.svg`)}
        className="store-icon"
      />

      <div>

        <div className="title">
          {game.title}
        </div>

        <a
          href={game.url}
          target="_blank"
        >
          Get Game
        </a>

      </div>

    </div>

  )

}