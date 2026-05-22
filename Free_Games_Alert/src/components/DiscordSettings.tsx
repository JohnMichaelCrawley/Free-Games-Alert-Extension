import { useEffect, useState } from "react"

type DiscordWebhook = {
  id: string
  name: string
  url: string
}

export default function DiscordSettings() {

  const [url, setUrl] = useState("")
  const [message, setMessage] = useState("")
  const [webhooks, setWebhooks] = useState<DiscordWebhook[]>([])

  useEffect(() => {
    loadWebhooks()
  }, [])

  async function loadWebhooks() {

const data = await chrome.storage.local.get("discordWebhooks")

const hooks: DiscordWebhook[] = Array.isArray(data.discordWebhooks)
  ? data.discordWebhooks
  : []
    setWebhooks(hooks)

  }

  async function saveWebhook() {

    if (!url.includes("discord.com/api/webhooks")) {
      setMessage("Invalid webhook URL")
      return
    }

    const data = await chrome.storage.local.get("discordWebhooks")

    const hooks = (data.discordWebhooks || []) as DiscordWebhook[]

    const newHook: DiscordWebhook = {
      id: Date.now().toString(),
      name: "Discord Server",
      url
    }

    hooks.push(newHook)

    await chrome.storage.local.set({
      discordWebhooks: hooks
    })

    setWebhooks(hooks)
    setUrl("")
    setMessage("Webhook saved!")

    setTimeout(() => {
      setMessage("")
    }, 3000)

  }

  async function removeWebhook(id: string) {

    const filtered = webhooks.filter(h => h.id !== id)

    await chrome.storage.local.set({
      discordWebhooks: filtered
    })

    setWebhooks(filtered)

  }

  async function testWebhook(url: string) {

    try {

      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          content: "🎮 Test message from Free Games Alerts extension!"
        })
      })

      setMessage("Test message sent!")

    } catch {

      setMessage("Webhook test failed")

    }

    setTimeout(() => {
      setMessage("")
    }, 3000)

  }

  return (

    <div>

      <h2>Discord</h2>

      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Discord webhook URL"
      />

      <button onClick={saveWebhook}>
        Save
      </button>

      {message && (
        <p style={{ marginTop: "8px", fontSize: "12px" }}>
          {message}
        </p>
      )}

      {webhooks.length > 0 && (

        <div style={{ marginTop: "10px" }}>

          {webhooks.map(hook => (

            <div
              key={hook.id}
              style={{
                display: "flex",
                gap: "6px",
                alignItems: "center",
                marginTop: "6px"
              }}
            >

              <span style={{ flex: 1 }}>
                {hook.name}
              </span>

              <button onClick={() => testWebhook(hook.url)}>
                Test
              </button>

              <button onClick={() => removeWebhook(hook.id)}>
                Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>

  )

}