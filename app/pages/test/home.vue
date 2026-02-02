<script setup lang="ts">
const test = async () => {
  console.log("Bouton cliqué !"); // Pour vérifier que le bouton marche
  try {
    const result = await $fetch(`/api/mods/1430352`)
    console.log("Résultat reçu :", result)
  } catch (error) {
    console.error("L'appel a échoué :", error)
  }
}

const test2 = async (e: Event) => {
  const target = e.target as HTMLInputElement
  const files = target.files
  if(!files) return
  let fingerprints = []
  for(const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const fingerprint = computeCurseFingerprint(bytes);
      fingerprints.push(fingerprint);
  }
  const result = await $fetch('/api/mods/fingerprints', {
      method: 'POST',
      body: fingerprints
  })
  console.log("Résultat reçu :", result)
}
</script>

<template>
  <div>test</div>
  <input type="file" webkitdirectory directory multiple @change="test2"/>
  <button @click="test">console log</button>
  <!-- <pre>{{ data }}</pre> -->
</template>
