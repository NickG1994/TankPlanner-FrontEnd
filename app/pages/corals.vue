<template>
  <div class="bg-slate-950 text-white min-h-screen flex flex-col">
    <SiteHeader />
    <main class="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">

      <!-- Header Section -->
      <section class="mb-12 text-center">
        <h1 class="text-5xl font-extrabold mb-4 tracking-tight bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent uppercase italic">
          Marine Coral Library
        </h1>
        <p class="text-slate-400 text-lg max-w-2xl mx-auto">
          From Nano-reefs to Apex systems. Explore the biological requirements of the ocean's most beautiful inhabitants.
        </p>
      </section>

      <!-- Spotlight Section (New Feature) -->
      <section v-if="coralSpotlight.length" class="mb-16">
        <h2 class="text-xl font-bold mb-6 text-cyan-400 uppercase tracking-widest">Editor's Choice</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="coral in coralSpotlight" :key="coral.id" class="relative group overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl">
             <div class="aspect-video bg-slate-800 animate-pulse" v-if="!coral.image"></div>
             <img v-else :src="coral.image" class="object-cover w-full h-48 group-hover:scale-105 transition duration-500" />
             <div class="p-4">
               <h3 class="font-bold text-lg">{{ coral.species_scientific_name }}</h3>
               <p class="text-slate-400 text-sm italic">{{ coral.species_type }}</p>
             </div>
          </div>
        </div>
      </section>

      <!-- Search & Filter Bar -->
      <section class="sticky top-4 z-20 flex flex-col md:flex-row gap-4 mb-12 bg-slate-900/60 backdrop-blur-lg p-3 rounded-2xl border border-white/10 shadow-2xl w-full">
        <div class="relative flex-1 group">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input type="text" v-model="search" class="w-full p-4 pl-12 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus:border-cyan-400 transition outline-none" placeholder="Search (e.g. Micromussa, Acropora...)">
        </div>

      <select v-model="type" class="p-4 rounded-xl border border-white/10 bg-white/5 text-white focus:border-cyan-400 transition outline-none cursor-pointer">
        <option value="All">All Corals</option>
        <option value="Easy">Easy Corals</option> 
        <option value="Medium">Medium Corals</option>
        <option value="Hard">Hard Corals</option>
      </select>
      </section>
      
      <!-- Main Results Grid (New Feature) -->
      <section>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="item in filterData" :key="item.id" class="relative rounded-3xl border border-white/5 border-2 hover:border-cyan-400/50 z-20 transition group overflow-hidden">
            <div class="relative h-56 overflow-hidden">
              <img :src="`http://192.168.237.128/${item.website_img_url}`" class="w-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <span class="absoule left-4 text-xs px-2 py-1 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
                {{ item.species_type }}
              </span>
            </div>
            <div class="p-6">
              <h4 class="font-bold mb-1 text-xl group-hover:text-cyan-400 transition-colors truncate">{{ item.species_scientific_name }}</h4>
              <h6 class="font-bold mb-12 text-sm italic truncate">{{ item.species_common_name }}</h6>
              <NuxtLink :to="`/species/${item.coral_id}`" class="block w-full text-center bg-white/5 hover:bg-cyan-500 hover:text-slate-950 border border-white/10 text-white font-black py-4 rounded-2xl text-sm transition-all">Profile Details</NuxtLink>
            </div>

          </div>
        </div>
      </section>

    </main>
    <SiteFooter />
  </div>
</template>
<script setup>
import { storeToRefs } from 'pinia'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import { useSpeciesStore } from '~/../stores/species' // Fixed store path

// State
const search = ref('')
const type = ref('All')

const speciesStore = useSpeciesStore()
const { corals } = storeToRefs(speciesStore)

// Initial Data Fetch
await callOnce(async () => {
  await speciesStore.fetchCorals()
})

// Feature: Spotlight (First 3 items)
const coralSpotlight = computed(() => {
  return corals.value ? corals.value.corals.slice(0, 3) : []
})

// Feature: Filtered Search Logic
const filterData = computed(() => {
  if (!corals.value) return []
  
  return corals.value.corals.filter(s => {
    const searchTerm = search.value.toLowerCase()
    const nameMatch = s.species_scientific_name?.toLowerCase().includes(searchTerm)
    const typeMatch = s.species_type?.toLowerCase().includes(searchTerm)
    
    // Filter by Dropdown (Type)
    const dropdownMatch = type.value === 'All' || s.species_type === type.value
    
    return (nameMatch || typeMatch) && dropdownMatch
  })
})
</script>

