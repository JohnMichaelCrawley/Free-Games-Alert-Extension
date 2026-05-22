export async function fetchGames(url: string){
    const res = await fetch(url)
    const json = await res.json()

    return json.data.children.map((p: any) => ({
        id: p.data.id,
        title: p.data.title,
        url: "https://reddit.com" + p.data.permalink,
        externalUrl: p.data.url
    }))
}