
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
const reefSafeOnly = ref(false)

const normalizeSpecies = (value: unknown) => {
  if (Array.isArray(value)) return value
  if (value && typeof value === 'object' && Array.isArray((value as { species?: unknown }).species)) {
    return (value as { species: Array<Record<string, unknown>> }).species
  }
  return []
}

const fishSpecies = computed(() => normalizeSpecies(species.value).filter((item: Record<string, unknown>) => {
  const type = String(item?.species_type ?? '').toLowerCase()
  return type !== 'coral' && type !== 'invertebrate'
}))

const filteredFish = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return fishSpecies.value.filter((item: Record<string, unknown>) => {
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
    const matchesCare = !selectedCareLevel.value || String(item?.care_level ?? '').toLowerCase() === selectedCareLevel.value.toLowerCase()
    const matchesType = !selectedType.value || String(item?.species_type ?? '').toLowerCase() === selectedType.value.toLowerCase()
    const matchesReefSafe = !reefSafeOnly.value || Number(item?.fish_reef_safe ?? 0) === 1

    return matchesQuery && matchesCare && matchesType && matchesReefSafe
  })
})

const spotlightItems = computed(() => filteredFish.value.slice(0, 3).map((item: Record<string, unknown>) => ({
  name: String(item?.species_common_name ?? 'Featured Species'),
  type: String(item?.species_type ?? 'Marine Fish'),
  description: String(item?.description ?? 'A standout choice for a modern reef setup.').slice(0, 90)
})))

onMounted(async () => {
  await useStore.fetchFish()
})
</script>

<template>
  <div class="space-y-8">
    <section class="rounded-[2rem] border border-cyan-200/70 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-600/10 p-8 lg:p-10">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Fish collection</p>
          <h1 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Browse marine fish with confidence</h1>
          <p class="mt-3 text-base leading-7 text-slate-300">
            Search by name, care level, or type to explore fish that fit your planned reef environment.
          </p>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200">
          {{ filteredFish.length }} species visible
        </div>
      </div>
    </section>

    <SpotLight title="Fish spotlight" subtitle="Featured additions for your tank build" :items="spotlightItems" />

    <section class="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-sm">
      <div class="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-2xl font-semibold text-white">Marine fish catalog</h2>
          <p class="text-sm text-slate-400">Use the search bar or browse the full list below.</p>
        </div>
      </div>
      
      <div class="md:col-span-1 rounded-[1.25rem] border border-slate-700 bg-slate-950/70 p-4 mb-6 text-sm text-slate-300">
          <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Search</span>
          <div class="w-full">
            <SearchBar v-model="searchQuery" placeholder="Search marine fish..." />
          </div>
        </div>

      <div class="mb-8 grid gap-4 md:grid-cols-4">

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
            <option value="marine">Marine</option>
            <option value="reef">Reef</option>
            <option value="fish">Fish</option>
          </select>
        </label>

        <label class="flex items-center justify-between rounded-[1.25rem] border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300">
          <span>
            <span class="mb-1 block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Reef safe</span>
            Only reef-safe species
          </span>
          <input v-model="reefSafeOnly" type="checkbox" class="h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-500" />
        </label>
      </div>

      <Card v-if="filteredFish.length" :cardData="filteredFish" />
      <div v-else-if="loading" class="rounded-2xl border border-dashed border-cyan-400/40 bg-cyan-500/10 p-8 text-center text-cyan-100">
        Loading fish data...
      </div>
      <div v-else class="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center text-slate-400">
        No fish match your search yet. Try a broader term.
      </div>
    </section>
  </div>
</template>