<template>
  <div>
    <SiteHeader />
    <main class="max-w-4xl mx-auto p-6">
      <h2 class="text-2xl font-bold">Upload Species (dev)</h2>
      <p class="text-gray-600 mt-2">Example form to POST species JSON to the server using the current auth token.</p>

      <textarea v-model="json" class="w-full h-64 p-2 border mt-4"></textarea>
      <div class="mt-4 space-x-2">
        <button @click="send" class="bg-cyan-600 text-white px-4 py-2 rounded">Send</button>
        <button @click="fillSample" class="bg-white border px-4 py-2 rounded">Fill Sample</button>
      </div>

      <pre class="mt-4 bg-gray-100 p-4 rounded">{{ result }}</pre>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import { ref } from 'vue'
import { useAuthStore } from '~/../stores/auth'
import { useSpeciesApi } from '~/composables/useSpeciesApi'

const json = ref('')
const result = ref('')
const auth = useAuthStore()
const api = useSpeciesApi()

function fillSample() {
  json.value = JSON.stringify({
    science_name: 'Amphiprion ocellaris',
    common_name: 'Clownfish',
    species_family: 'Pomacentridae',
    Species_Type: 'Fish',
    coral_type: '',
    species_care_level: 'Easy',
    PhRange: '8.0-8.4',
    AmmoniaRange: '0',
    NitriteRange: '0',
    NitrateRange: '0-10',
    species_temp_range: '24-27',
    species_max_adult_size: '11 cm',
    species_region: 'Indo-Pacific',
    species_diet: 'Omnivore',
    species_temperment: 'Peaceful',
    species_reef_safe: 1,
    species_venmous: false,
    species_img_src: [],
    fish_desc: 'A hardy and popular reef aquarium fish.',
    species_min_tank_size: '20',
    pCoralFlow: '',
    pCoralPar: ''
  }, null, 2)
}

async function send() {
  try {
    const payload = JSON.parse(json.value)
    const res = await api.postSpecies(payload)
    result.value = JSON.stringify(res, null, 2)
  } catch (e) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    result.value = (e && e.message) ? e.message : JSON.stringify(e)
  }
}
</script>
