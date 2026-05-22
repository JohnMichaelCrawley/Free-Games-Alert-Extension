export function detectStore(url: string){
    if (url.includes("steampowered"))
    {
        return "steam"
    }
    if (url.includes("epicgames"))
    {
        return "epic"
    }
    if (url.includes("gog"))
    {
        return "gog"
    }
    return "generic"
}