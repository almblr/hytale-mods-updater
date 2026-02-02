export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const fingerprints = await readBody(event)
  return await $fetch('https://api.curseforge.com/v1/fingerprints/70216', {
    method: 'POST',
    body: JSON.stringify({
      'fingerprints': fingerprints
    }),
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'x-api-key': config.curseforgeApiKey,
      'User-Agent': 'Nuxt-App'
    }
  })
})
