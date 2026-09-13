<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import SearchBar from '~/components/SearchBar.vue'
import Card from '~/components/Card.vue'
import SpotLight from '~/components/SpotLight.vue'
import { useSpeciesStore } from '~/../stores/species'
import { RouterLink } from 'vue-router'

const speciesStore = useSpeciesStore()
const { species, loading } = storeToRefs(speciesStore)
const searchQuery = ref('')
const selectedCareLevel = ref('')
const selectedType = ref('')
const reefSafeOnly = ref(false)
const router = useRoute()

const isSpeciesRecord = (value: unknown): value is Record<string, unknown> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false

  return ['species_common_name', 'species_id', 'species_type', 'care_level', 'description', 'website_img_url'].some(key => key in value)
}

const normalizeSpecies = (value: unknown): Array<Record<string, unknown>> => {
  if (Array.isArray(value)) {
    return value.flatMap(item => normalizeSpecies(item))
  }

  if (isSpeciesRecord(value)) return [value]

  if (value && typeof value === 'object') {
    return Object.values(value as Record<string, unknown>).flatMap(item => normalizeSpecies(item))
  }

  return []
}

const allSpecies = computed(() => normalizeSpecies(species.value))

const filteredSpecies = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return allSpecies.value.filter((item: Record<string, unknown>) => {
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
    const matchesReefSafe = !reefSafeOnly.value || Number(item?.fish_reef_safe ?? item?.reef_safe ?? 0) === 1

    return matchesQuery && matchesCare && matchesType && matchesReefSafe
  })
})

const spotlightItems = computed(() => filteredSpecies.value.slice(0, 3).map((item: Record<string, unknown>) => ({
  name: String(item?.species_common_name ?? 'Featured Species'),
  species_common_name: String(item?.species_common_name ?? 'Featured Species'),
  type: String(item?.species_type ?? 'Marine Species'),
  description: String(item?.description ?? 'A featured marine species for your next tank plan.').slice(0, 90),
  website_img_url: String(item?.website_img_url ?? '')
})))

onMounted(async () => {
  await speciesStore.fetchSpecies()
})

</script>

<template>
  <div class="bg-slate-950 text-white min-h-screen flex flex-col">
    <SiteHeader />

    <main class="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
      <section class="rounded-[2rem] border border-cyan-200/70 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-600/10 p-8 lg:p-10">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-2xl">
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Species library</p>
            <h1 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Browse the full marine species database</h1>
            <p class="mt-3 text-base leading-7 text-slate-300">
              Search, filter, and review the catalog with the same experience used across fish and coral pages.
            </p>
          </div>

          <div class="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200">
            {{ filteredSpecies.length }} species visible
          </div>
        </div>
      </section>

      <div class="mt-8">
        <SpotLight title="Species spotlight" subtitle="A quick look at featured marine life" :items="spotlightItems" />
      </div>

      <section class="mt-8 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-sm">
        <div class="mb-6">
          <h2 class="text-2xl font-semibold text-white">Species catalog</h2>
          <p class="text-sm text-slate-400">Use the search bar and filters to narrow the full species database.</p>
        </div>

        <div class="mb-8 grid gap-4 md:grid-cols-4">
          <div class="md:col-span-1 rounded-[1.25rem] border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300">
            <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Search</span>
            <div class="w-full">
              <SearchBar v-model="searchQuery" placeholder="Search species..." />
            </div>
          </div>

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
              <option value="coral">Coral</option>
              <option value="invertebrate">Invertebrate</option>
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

        <Card v-if="filteredSpecies.length" :cardData="filteredSpecies" />
        <div v-else-if="loading" class="rounded-2xl border border-dashed border-cyan-400/40 bg-cyan-500/10 p-8 text-center text-cyan-100">
          Loading species data...
        </div>
        <div v-else class="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center text-slate-400">
          No species match your search yet.
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.transition-transform {
  will-change: transform;
}
.italic {
  font-style: italic;
}
</style>