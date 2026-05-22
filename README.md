# Free Games Alert Extension

Still currently under development

An extension for Chrome that monitors sub-Reddits for free games posts and alerts you when something on your wishlist drops, this extension also hooks up to your Discord using webhooks so any updates will be posted on your Discord server

## Features

- **Live feed** — polls r/freegames and r/FreeGameFindings every 5 minutes and displays the latest posts in the popup
- **Store icons** — automatically detects Steam, Epic Games, and GOG links and shows the relevant store icon
- **Wishlist alerts** — add game names to your wishlist and receive a browser notification when a match is found
- **Discord webhooks** — forward every new free game post (or wishlist hits with `@everyone`) to a Discord channel
- **Custom sources** — add or remove Reddit sources to suit your preferences
- **Dark mode** — toggle between light and dark themes from the popup

## Installation

1. Clone or download this repository
2. Navigate into the project folder and install dependencies:
   ```bash
   cd Free_Games_Alert
   npm install
   ```
3. Build the extension:
   ```bash
   npm run build
   ```
4. Open Chrome and go to `chrome://extensions`
5. Enable **Developer mode** (top right)
6. Click **Load unpacked** and select the `dist` folder

The extension will start polling immediately after installation.

## Usage

### Popup
Click the extension icon to open the popup. The **Latest Free Games** section shows the most recent posts fetched from your sources. Click **Get Game** on any entry to open the link.

### Wishlist
Add game names (e.g. `Cyberpunk`, `GTA`) to your wishlist. When a matching title appears in a new post, you'll receive a browser notification and a Discord alert with `@everyone` (if a webhook is configured).

### Discord Webhooks
Paste a Discord webhook URL and click save. Use the test button to verify the webhook is working. All new free game posts will be forwarded automatically — wishlist matches are sent with `@everyone`.

### Sources
The extension comes pre-configured with:
- [r/freegames](https://www.reddit.com/r/freegames)
- [r/FreeGameFindings](https://www.reddit.com/r/FreeGameFindings)

You can add any Reddit subreddit's `.json` feed as an additional source, or remove the defaults.

## Tech Stack

- **React** + **TypeScript**
- **Vite** (build tool)
- **Chrome Extensions Manifest V3**

## Development
Run the dev server for UI work:
```bash
npm run dev
```

After making changes, rebuild and reload the extension in `chrome://extensions` to see them take effect.
