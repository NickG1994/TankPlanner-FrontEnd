<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useSpeciesStore } from '~/../stores/species'

// 1. PINIA STORE SETUP
const speciesStore = useSpeciesStore()
const { species, isLoading } = storeToRefs(speciesStore)

// 2. REACTIVE STATE
const search = ref("")
const type = ref("")
const currentSlide = ref(0)
const currentPage = ref(1)
const itemsPerPage = 12

// 3. NUXT 4 DATA FETCHING (SSR Friendly)
await callOnce(async () => {
  await speciesStore.fetchSpecies()
  console.log('species: ', species)
})

// 4. COMPUTED LOGIC
const allSpecies = computed(() => species.value?.species || [])
const featured = computed(() => allSpecies.value.slice(0, 3))

const filteredSpecies = computed(() => {
  return allSpecies.value.filter(s => {
    const matchesSearch = s.species_common_name?.toLowerCase().includes(search.value.toLowerCase())
    const matchesType = !type.value || s.species_type === type.value
    return matchesSearch && matchesType
  })
})

const totalPages = computed(() => Math.ceil(filteredSpecies.value.length / itemsPerPage))
const paginatedSpecies = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredSpecies.value.slice(start, end)
})

const visiblePages = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const delta = 2 // Number of pages to show on each side of current
  const range = []
  const rangeWithDots = []
  let l

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      range.push(i)
    }
  }

  for (let i of range) {
    if (l) {
      if (i - l === 2) {
        rangeWithDots.push(l + 1)
      } else if (i - l !== 1) {
        rangeWithDots.push('...')
      }
    }
    rangeWithDots.push(i)
    l = i
  }

  return rangeWithDots
})

// 5. METHODS
const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++ }
const prevPage = () => { if (currentPage.value > 1) currentPage.value-- }
const scrollToTop = () => { window.scrollTo({ top: 0, behavior: 'smooth' }) }

// 6. WATCHERS
watch([search, type], () => { currentPage.value = 1 })

// 7. LIFECYCLE
onMounted(() => {
  setInterval(() => {
    if (featured.value.length) {
      currentSlide.value = (currentSlide.value + 1) % featured.value.length
    }
  }, 5000)
})
</script>

<template>
  <div class="bg-slate-950 text-white min-h-screen flex flex-col">
    <SiteHeader />

    <main class="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">

      <section class="mb-12 text-center">
        <h1 class="text-5xl font-extrabold mb-4 tracking-tight bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent uppercase italic">
          Marine Species Library
        </h1>
        <p class="text-slate-400 text-lg max-w-2xl mx-auto">
          From Nano-reefs to Apex systems. Explore the biological requirements of the ocean's most beautiful inhabitants.
        </p>
      </section>

      <section class="mb-12 p-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl">
        <div class="bg-slate-950 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-4">
            <div class="bg-cyan-500/10 p-3 rounded-full">
              <svg class="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0114 0z" />
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-white">Pro Tip: Avoiding Algae</h4>
              <p class="text-slate-400 text-sm">Always introduce your "Cleanup Crew" (Invertebrates) before your first fish to keep nitrates in check.</p>
            </div>
          </div>
          <button @click="type = 'Invertebrate'" class="whitespace-nowrap bg-white text-slate-950 px-6 py-2 rounded-lg font-bold text-sm hover:bg-cyan-400 transition">View Cleanup Crew</button>
        </div>
      </section>

      <section class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div class="bg-white/5 border border-white/10 p-4 rounded-2xl text-center backdrop-blur-sm">
          <p class="text-cyan-400 text-2xl font-bold">{{ filteredSpecies.length }}</p>
          <p class="text-slate-500 text-[10px] uppercase tracking-widest mt-1 font-bold">Matching Results</p>
        </div>
        <div class="bg-white/5 border border-white/10 p-4 rounded-2xl text-center backdrop-blur-sm">
          <p class="text-green-400 text-2xl font-bold">
            {{ filteredSpecies.filter(s => s.fish_care_level === 'Easy').length }}
          </p>
          <p class="text-slate-500 text-[10px] uppercase tracking-widest mt-1 font-bold">Beginner Level</p>
        </div>
        <div class="bg-white/5 border border-white/10 p-4 rounded-2xl text-center backdrop-blur-sm">
          <p class="text-blue-400 text-2xl font-bold">
            {{ filteredSpecies.filter(s => s.fish_reef_safe === 1).length }}
          </p>
          <p class="text-slate-500 text-[10px] uppercase tracking-widest mt-1 font-bold">Reef Safe</p>
        </div>
        <div class="bg-white/5 border border-white/10 p-4 rounded-2xl text-center backdrop-blur-sm">
          <p class="text-purple-400 text-2xl font-bold">62</p>
          <p class="text-slate-500 text-[10px] uppercase tracking-widest mt-1 font-bold">Total Species</p>
        </div>
      </section>

      <section class="mb-12 overflow-x-auto pb-4">
        <div class="flex gap-4 min-w-max">
          <button @click="type = 'Marine'" class="group bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 hover:border-cyan-400 transition">
            <div class="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition">🐠</div>
            <div class="text-left">
              <p class="font-bold">Marine Fish</p>
              <p class="text-xs text-slate-500">Showcase inhabitants</p>
            </div>
          </button>
          <button @click="type = 'Coral'" class="group bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 hover:border-cyan-400 transition">
            <div class="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition">🪸</div>
            <div class="text-left">
              <p class="font-bold">Corals</p>
              <p class="text-xs text-slate-500">SPS, LPS & Softies</p>
            </div>
          </button>
          <button @click="type = 'Invertebrate'" class="group bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 hover:border-cyan-400 transition">
            <div class="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition">🐚</div>
            <div class="text-left">
              <p class="font-bold">Invertebrates</p>
              <p class="text-xs text-slate-500">The cleanup crew</p>
            </div>
          </button>
        </div>
      </section>

      <section class="sticky top-4 z-20 flex flex-col md:flex-row gap-4 mb-12 bg-slate-900/60 backdrop-blur-lg p-3 rounded-2xl border border-white/10 shadow-2xl">
        <div class="relative flex-1 group">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input v-model="search" type="text" placeholder="Search (e.g. Clownfish, Tangs...)" class="w-full p-4 pl-12 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus:border-cyan-400 transition outline-none" />
        </div>
        <select v-model="type" class="p-4 rounded-xl border border-white/10 bg-white/5 text-white focus:border-cyan-400 transition outline-none cursor-pointer">
          <option value="">All Types</option>
          <option value="Marine">Fish</option> 
          <option value="Coral">Coral</option>
          <option value="Invertebrate">Invertebrate</option>
        </select>
      </section>

      <div v-if="isLoading" class="text-center py-20">
        <div class="animate-spin rounded-full h-14 w-14 border-t-2 border-cyan-400 mx-auto"></div>
        <p class="mt-4 text-slate-400 font-medium">Fetching the latest reef data...</p>
      </div>
      
      <template v-else>
        <section v-if="featured.length && !search && currentPage === 1" class="mb-16">
          <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-900/20 to-slate-900/40 border border-white/10 shadow-inner">
            <div class="flex transition-transform duration-700 ease-in-out" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
              <div v-for="s in featured" :key="s.species_id" class="min-w-full p-10 md:p-16 flex flex-col md:flex-row items-center gap-12">
                <img :src="`http://192.168.237.128/${s.website_img_url}`" class="w-64 h-64 object-cover rounded-3xl shadow-2xl border-4 border-white/5" />
                <div class="flex-1 text-center md:text-left">
                  <div class="inline-block bg-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4">Spotlight Species</div>
                  <h3 class="text-4xl font-black text-white mb-2 leading-none">{{ s.species_common_name }}</h3>
                  <p class="text-slate-400 italic text-xl mb-6">{{ s.species_scientific_name }}</p>
                  <p class="text-slate-300 line-clamp-2 text-lg mb-8">{{ s.description }}</p>
                  <NuxtLink :to="`/species/${s.species_id}`" class="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-10 py-4 rounded-2xl transition-all shadow-xl shadow-cyan-500/20">View Full Profile</NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div v-for="s in paginatedSpecies" :key="s.species_id" class="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-400 transition-all duration-500">
              <div class="relative h-56 overflow-hidden">
                <div v-if="s.species_type" class="absolute top-4 left-4 bg-cyan-500 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded shadow-lg uppercase tracking-wider z-10">{{ s.species_type }}</div>
                <img :src="`http://192.168.237.128/${ s.website_img_url }`" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div v-if="s.fish_reef_safe === 1" class="absolute top-4 right-4 bg-green-500/80 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded shadow-lg uppercase tracking-wider">Reef Safe</div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-white truncate group-hover:text-cyan-400 transition-colors">{{ s.species_common_name }}</h3>
                <p class="text-slate-500 text-xs italic mb-6">{{ s.species_scientific_name }}</p>
                <NuxtLink :to="`/species/${s.species_id}`" class="block w-full text-center bg-white/5 hover:bg-cyan-500 hover:text-slate-950 border border-white/10 text-white font-black py-4 rounded-2xl text-sm transition-all">Profile Details</NuxtLink>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-center gap-2 mt-12">
            <!-- Prev Button -->
            <button 
              @click="prevPage" 
              :disabled="currentPage === 1"
              class="p-2 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30"
            >
              ←
            </button>
          
            <!-- Page Numbers -->
            <template v-for="page in visiblePages" :key="page">
              <span v-if="page === '...'" class="px-2 text-slate-500">...</span>
              <button
                v-else
                @click="currentPage = page"
                :class="[
                  'w-10 h-10 rounded-lg font-bold transition',
                  currentPage === page 
                    ? 'bg-cyan-500 text-white' 
                    : 'bg-white/5 border border-white/10 text-slate-400 hover:border-cyan-400'
                ]"
              >
                {{ page }}
              </button>
            </template>
          
            <!-- Next Button -->
            <button 
              @click="nextPage" 
              :disabled="currentPage === totalPages"
              class="p-2 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30"
            >
              →
            </button>
          </div>

        </section>
      </template>

      <section class="mt-24 rounded-[40px] bg-white text-slate-950 p-10 flex flex-col md:flex-row items-center gap-10">
        <div class="flex-1">
          <h2 class="text-4xl font-black tracking-tight mb-4 leading-none">Stay Updated on <br/> New Species.</h2>
          <p class="text-slate-600 font-medium mb-8">We add new species every week. Subscribe to get care guides sent directly to your inbox.</p>
          <div class="flex gap-2">
            <input type="email" placeholder="Enter your email" class="bg-slate-100 border border-slate-200 px-6 py-4 rounded-2xl flex-1 focus:ring-2 focus:ring-cyan-500 outline-none" />
            <button class="bg-slate-950 text-white px-8 py-4 rounded-2xl font-black hover:bg-slate-800 transition">Join Now</button>
          </div>
        </div>
        <div class="w-full md:w-1/3 bg-slate-100 rounded-3xl p-8 flex flex-col items-center text-center">
          <p class="text-5xl mb-4">📚</p>
          <p class="font-bold text-xl mb-2">Species Library</p>
          <p class="text-slate-500 text-sm">Download our complete care-guide PDF for offline reading at your LFS.</p>
        </div>
      </section>

    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
/* Smooth transition for the slider */
.transition-transform {
  will-change: transform;
}
/* Ensure long scientific names don't break layout */
.italic {
  font-style: italic;
}
</style>