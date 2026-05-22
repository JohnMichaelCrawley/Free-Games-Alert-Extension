import { useEffect, useState } from "react"

export default function WishlistManager() {

  const [wishlist, setWishlist] = useState<string[]>([])
  const [input, setInput] = useState("")

useEffect(() => {

  chrome.storage.local.get(["wishlist"], (data: { wishlist?: string[] }) => {

    if (data.wishlist) {
      setWishlist(data.wishlist)
    }

  })

}, [])

  function addGame() {

    const updated = [...wishlist, input]

    setWishlist(updated)

    chrome.storage.local.set({
      wishlist: updated
    })

    setInput("")

  }

  function removeGame(name: string) {

    const updated = wishlist.filter(w => w !== name)

    setWishlist(updated)

    chrome.storage.local.set({
      wishlist: updated
    })

  }

  return (

    <div>

      <h2>⭐ Wishlist</h2>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Game name"
      />

      <button onClick={addGame}>
        Add
      </button>

      {wishlist.map(w => (

        <div key={w}>

          {w}

          <button onClick={() => removeGame(w)}>
            Remove
          </button>

        </div>

      ))}

    </div>

  )

}