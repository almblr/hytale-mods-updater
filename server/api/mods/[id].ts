export default defineEventHandler(async (event) => {
  console.log(event);
  const config = useRuntimeConfig()
  
  // On récupère l'ID passé dans l'URL (ex: 1430352)
  const id = getRouterParam(event, 'id')

  // On injecte l'ID dynamiquement dans l'URL de CurseForge
  return await $fetch(`https://api.curseforge.com/v1/mods/${id}`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'x-api-key': config.curseforgeApiKey,
      'User-Agent': 'Nuxt-App'
    }
  })
})
