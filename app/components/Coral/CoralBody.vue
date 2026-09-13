<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import SearchBar from '~/components/SearchBar.vue'
import Card from '~/components/Card.vue'
import SpotLight from '~/components/SpotLight.vue'
import { useSpeciesStore } from '~/../stores/species'

const useStore = useSpeciesStore()
const { species, loading } = storeToRefs(useStore)
const searchQuery = ref('')
const selectedCareLevel = ref('')
const selectedType = ref('')
const flowLevel = ref('')

const isSpeciesRecord = (value: unknown): value is Record<string, unknown> => {
  return !!value && typeof value === 'object' && !Array.isArray(value) && (
    'species_common_name' in value ||
    'species_id' in value ||
    'species_type' in value ||
    'care_level' in value ||
    'description' in value ||
    'website_img_url' in value
  )
}

const normalizeSpecies = (value: unknown): Array<Record<string, unknown>> => {
  if (Array.isArray(value)) {
    return value.flatMap(item => normalizeSpecies(item))
  }

  if (isSpeciesRecord(value)) {
    return [value]
  }

  if (value && typeof value === 'object') {
    return Object.values(value as Record<string, unknown>).flatMap(item => normalizeSpecies(item))
  }

  return []
}

const coralSpecies = computed(() => normalizeSpecies(species.value))

const filteredCorals = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return coralSpecies.value.filter((item: Record<string, unknown>) => {
    const haystack = [
      item?.species_common_name,
      item?.species_type,
      item?.care_level,
      item?.description
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesQuery = !query || haystack.includes(query)
    const matchesCare = !selectedCareLevel.value || String(item?.care_level ?? '').toLowerCase().includes(selectedCareLevel.value.toLowerCase())
    const matchesType = !selectedType.value || String(item?.species_type ?? '').toLowerCase().includes(selectedType.value.toLowerCase())
    const matchesFlow = !flowLevel.value || String(item?.care_level ?? '').toLowerCase().includes(flowLevel.value.toLowerCase())

    return matchesQuery && matchesCare && matchesType && matchesFlow
  })
})

const spotlightItems = computed(() => filteredCorals.value.slice(0, 3).map((item: Record<string, unknown>) => ({
  name: String(item?.species_common_name ?? 'Featured Coral'),
  type: String(item?.species_type ?? 'Coral'),
  description: String(item?.description ?? 'A colorful choice for reef tanks.').slice(0, 90)
})))

onMounted(async () => {
  await useStore.fetchCorals()
})
</script>

<template>
  <div class="space-y-8">
    <section class="rounded-[2rem] border border-cyan-200/70 bg-gradient-to-r from-pink-500/10 via-slate-900 to-cyan-600/10 p-8 lg:p-10">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Corals</p>
          <h1 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Build a reef with the right coral mix</h1>
          <p class="mt-3 text-base leading-7 text-slate-300">
            Sort by type, care level, or name to find corals that fit your tank plan.
          </p>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200">
          {{ filteredCorals.length }} coral records visible
        </div>
      </div>
    </section>

    <SpotLight title="Coral spotlight" subtitle="The best coral picks for your next reef upgrade" :items="spotlightItems" />

    
    <section class="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-sm">
      <div class="mb-6">
        <h2 class="text-2xl font-semibold text-white">Coral catalog</h2>
        <p class="text-sm text-slate-400">This view pulls in coral records from the live species API.</p>
      </div>

      <div class="md:col-span-1 rounded-[1.25rem] border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300 mb-4">
        <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Search</span>
        <div class="w-full">
          <SearchBar v-model="searchQuery" placeholder="Search coral species..." />
        </div>
      </div>

      <div class="mb-8 grid gap-4 md:grid-cols-3">

        <label class="rounded-[1.25rem] border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300">
          <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Care level</span>
          <select v-model="selectedCareLevel" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-400">
            <option value="">All care levels</option>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        <label class="rounded-[1.25rem] border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300">
          <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Type</span>
          <select v-model="selectedType" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-400">
            <option value="">All types</option>
            <option value="sps">SPS</option>
            <option value="lps">LPS</option>
            <option value="soft">Soft</option>
          </select>
        </label>

        <label class="rounded-[1.25rem] border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300">
          <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Flow preference</span>
          <select v-model="flowLevel" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-400">
            <option value="">Any flow</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>
      
      <Card v-if="filteredCorals.length" :cardData="filteredCorals" />
      <div v-else-if="loading" class="rounded-2xl border border-dashed border-cyan-400/40 bg-cyan-500/10 p-8 text-center text-cyan-100">
        Loading coral data...
      </div>
      <div v-else class="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center text-slate-400">
        No coral matches your search yet.
      </div>
    </section>
  </div>
</template>