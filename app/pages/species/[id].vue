<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useSpeciesStore } from '~/../stores/species'

const route = useRoute()
const speciesStore = useSpeciesStore()
const { species } = storeToRefs(speciesStore)

const normalizeSpeciesList = (value: unknown) => {
  if (Array.isArray(value)) return value

  if (value && typeof value === 'object') {
    const maybeList = (value as { species?: unknown; data?: unknown; items?: unknown }).species
      ?? (value as { species?: unknown; data?: unknown; items?: unknown }).data
      ?? (value as { species?: unknown; data?: unknown; items?: unknown }).items

    if (Array.isArray(maybeList)) return maybeList
  }

  return []
}

const allSpecies = computed(() => normalizeSpeciesList(species.value))
const speciesId = computed(() => String(route.params.id ?? ''))

const speciesData = computed(() => {
  return allSpecies.value.find((item: Record<string, unknown>) => String(item?.species_id ?? '') === speciesId.value)
})

const imageUrl = computed(() => {
  const imagePath = speciesData.value?.website_img_url
  if (!imagePath) return ''

  if (typeof imagePath === 'string' && /^https?:\/\//i.test(imagePath)) {
    return imagePath
  }

  const apiBase = useRuntimeConfig().public.apiBase
  if (!apiBase) return imagePath

  return /^https?:\/\//i.test(String(apiBase))
    ? `${String(apiBase).replace(/\/$/, '')}/${imagePath}`
    : `http://${String(apiBase).replace(/\/$/, '')}/${imagePath}`
})

await callOnce(async () => {
  if (!allSpecies.value.length) {
    await speciesStore.fetchSpecies()
  }
})

onMounted(async () => {
  if (!allSpecies.value.length) {
    await speciesStore.fetchSpecies()
  }
})

useHead({
  title: speciesData.value ? `${String(speciesData.value?.species_common_name ?? 'Species')} - Care Guide` : 'Species Not Found'
})
</script>

<template>
  <div class="bg-slate-950 text-white min-h-screen flex flex-col">
    <SiteHeader />

    <main class="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
      <NuxtLink to="/species" class="text-cyan-400 hover:text-cyan-300 flex items-center gap-2 mb-8 group">
        <svg class="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
        Back to Library
      </NuxtLink>

      <div v-if="speciesData">
        <div class="grid md:grid-cols-2 gap-12 items-start">
          <div class="relative group">
            <div class="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img
              v-if="imageUrl"
              :src="imageUrl"
              :alt="speciesData.species_common_name || 'Species image'"
              class="relative rounded-2xl w-full object-cover shadow-2xl border border-white/10"
            />
            <div v-else class="relative flex h-96 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-900/80 text-slate-400">
              No image available
            </div>
          </div>

          <div v-if="speciesData.species_type !== 'Coral'">
            <h1 class="text-4xl font-black mb-2">{{ speciesData.species_common_name }}</h1>
            <p class="text-cyan-400 italic text-xl mb-6">{{ speciesData.species_scientific_name }}</p>

            <div class="grid grid-cols-2 gap-4">
              <div class="bg-white/5 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Care Level</p>
                <p class="text-lg font-bold">{{ speciesData.care_level }}</p>
              </div>
              <div class="bg-white/5 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Min Tank Size</p>
                <p class="text-lg font-bold">{{ speciesData.min_tank_size }}</p>
              </div>
              <div class="bg-white/5 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Temp Range</p>
                <p class="text-lg font-bold">{{ speciesData.temp_range }}°F</p>
              </div>
              <div class="bg-white/5 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Reef Safe</p>
                <p :class="speciesData.reef_safe == 1 ? 'text-green-400' : 'text-red-400'" class="text-lg font-bold">
                  {{ speciesData.reef_safe ? 'Yes' : 'No' }}
                </p>
              </div>
            </div>
          </div>
          <div v-else>
            <h1 class="text-4xl font-black mb-2">{{ speciesData.species_common_name }}</h1>
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-white/4 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Placement</p>
                <p class="text-lg font-bold">{{ speciesData.placement }}</p>
              </div>

              <div class="bg-white/4 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Light</p>
                <p class="text-lg font-bold">{{ speciesData.par }}</p>
              </div>

              <div class="bg-white/4 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Care Level</p>
                <p class="text-lg font-bold">{{ speciesData.care_level }}</p>
              </div>

              <div class="bg-white/4 p-4 rounded-xl border border-white/10">
                <p class="text-slate-500 text-[10px] uppercase font-bold">Temperment</p>
                <p :class="speciesData.temperment.includes('Aggressive') ? 'text-red-500' : speciesData.temperment.includes('Semi-aggressive') ? 'text-yellow-500' : 'text-green-500' " class="text-lg font-bold">{{ speciesData.temperment }}</p>
              </div>

            </div>
          </div>
        </div>

        <section class="mt-16">
          <h2 class="text-2xl font-bold mb-6 border-b border-white/10 pb-2">Species Overview</h2>
          <p class="text-slate-300 leading-relaxed text-lg">
            {{ speciesData.description }}
          </p>
        </section>
      </div>

      <div v-else class="text-center py-20">
        <h2 class="text-3xl font-bold mb-4">Species Not Found</h2>
        <p class="text-slate-400 mb-8">We couldn't find the marine life you're looking for in our current records.</p>
        <NuxtLink to="/species" class="bg-cyan-500 text-slate-950 px-8 py-3 rounded-xl font-bold">Return to Gallery</NuxtLink>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>