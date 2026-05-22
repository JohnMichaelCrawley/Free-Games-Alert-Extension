import { useEffect, useState } from "react"

export default function SourceManager() {

  const [sources, setSources] = useState<any[]>([])
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")

useEffect(() => {

  chrome.storage.local.get(["sources"], (data: { sources?: any[] }) => {

    if (data.sources) {
      setSources(data.sources)
    }

  })

}, [])

  function addSource() {

    const newSource = {
      title,
      url,
      enabled: true
    }

    const updated = [...sources, newSource]

    setSources(updated)

    chrome.storage.local.set({
      sources: updated
    })

    setTitle("")
    setUrl("")

  }

  function removeSource(url: string) {

    const updated = sources.filter(s => s.url !== url)

    setSources(updated)

    chrome.storage.local.set({
      sources: updated
    })

  }

  return (

    <div>

      <h2>Sources</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />

      <button onClick={addSource}>
        Add
      </button>

      {sources.map(s => (

        <div key={s.url}>

          {s.title}

          <button onClick={() => removeSource(s.url)}>
            Remove
          </button>

        </div>

      ))}

    </div>

  )

}