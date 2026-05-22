// Default sources
const defaultSources = [
  {
    id: "freegames",
    title: "r/freegames",
    url: "https://www.reddit.com/r/freegames/new.json",
    enabled: true
  },
  {
    id: "freegamefindings",
    title: "r/freegamefindings",
    url: "https://www.reddit.com/r/FreeGameFindings/new.json",
    enabled: true
  }
]


// Initialize extension
chrome.runtime.onInstalled.addListener(async () => {

  const data = await chrome.storage.local.get([
    "sources",
    "discordWebhooks"
  ])

  if (!data.sources) {

    await chrome.storage.local.set({
      sources: defaultSources,
      discordWebhooks: [],
      wishlist: [],
      recentGames: []
    })

  }

  chrome.alarms.create("pollSources", {
    periodInMinutes: 5
  })

  checkSources()

})


// Run when browser starts
chrome.runtime.onStartup.addListener(() => {
  checkSources()
})


// Alarm listener
chrome.alarms.onAlarm.addListener((alarm) => {

  if (alarm.name === "pollSources") {
    checkSources()
  }

})


// Main poller
async function checkSources() {

  console.log("Checking sources...")

  const data = await chrome.storage.local.get([
    "sources",
    "wishlist",
    "recentGames"
  ])

  const sources = data.sources || []
  const wishlist = data.wishlist || []
  let games = data.recentGames || []

  for (const source of sources) {

    if (!source.enabled) continue

    try {

const res = await fetch(source.url, {
  headers: {
    "User-Agent": "FreeGamesAlertExtension/1.0"
  }
})

if (!res.ok) {
  throw new Error(`Reddit request failed: ${res.status}`)
}

const json = await res.json()

      const posts = json.data.children.map(p => p.data)

      for (const post of posts) {

        const game = {
          id: post.id,
          title: post.title,
          url: post.url
        }

        // Skip duplicates
        if (games.find(g => g.id === game.id)) continue

        const isWishlist = matchesWishlist(game.title, wishlist)

        // Send Discord alert
        sendDiscord(game, isWishlist)

        // Show browser notification only for wishlist
        if (isWishlist) {
          notify(game)
        }

        games.unshift(game)

      }

    } catch (e) {

      console.error("Source failed:", source.url, e)

    }

  }

  games = games.slice(0, 50)

  chrome.storage.local.set({ recentGames: games })

}


// Wishlist matcher
function matchesWishlist(title, wishlist) {

  return wishlist.some(w =>
    title.toLowerCase().includes(w.toLowerCase())
  )

}


// Browser notification
function notify(game) {

  chrome.notifications.create({
    type: "basic",
    iconUrl: "icons/icon.png",
    title: "Wishlist Game Found!",
    message: game.title
  })

}


// Send Discord alerts
async function sendDiscord(game, isWishlist) {

  const data = await chrome.storage.local.get("discordWebhooks")
  const webhooks = data.discordWebhooks || []

  for (const hook of webhooks) {

    try {

      const message = isWishlist
        ? `@everyone 🎯 **Wishlist Game Found!**\n${game.title}\n${game.url}`
        : `🎮 **Free Game Posted**\n${game.title}\n${game.url}`

      await fetch(hook.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          content: message
        })
      })

    } catch (e) {

      console.error("Discord webhook failed:", e)

    }

  }

}