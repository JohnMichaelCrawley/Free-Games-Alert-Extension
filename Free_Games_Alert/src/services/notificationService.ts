export async function sendToDiscord(webhook: string, game: any)
{
  await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [
        {
          title: "Free Game Found",
          description: game.title,
          url: game.url,
          color: 5763719
        }
      ]
    })
  })
}