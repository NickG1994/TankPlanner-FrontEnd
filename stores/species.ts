import { defineStore } from 'pinia'
import Corals from '~/pages/corals.vue'

export const useSpeciesStore = defineStore('species', {
  state: () => ({
    // Initialize as null or an empty object so v-if works better
    species: null, 
    corals: null,
    loading: false,
    coralLoading:false,
    error: null
  }),
  actions: {
    
    async fetchSpecies() {
      const runtimeConfig = useRuntimeConfig()
      // Avoid fetching if we already have the data
      if (this.species) return 

      this.loading = true
      this.error = null

      try {
        // Use $fetch instead of useFetch inside Pinia actions
        const data = await $fetch(`${runtimeConfig.public.baseURL}/species/all`)
        
        // Directly assign the data (don't push!)
        this.species = data
        
        console.log('Successfully stored species:', this.species)
      } catch (err) {
        this.error = err
        console.error('Fetch error:', err)
      } finally {
        this.loading = false
      }
    },

    async fetchCorals() {
    const runtimeConfig = useRuntimeConfig()
    this.coralLoading = true
    try{
      const data = await $fetch(`${runtimeConfig.public.baseURL}/species/corals`)
      
      console.log('corals data fetched: ', Corals)

      //assign coral data to store 
      this.corals = data

    }catch(err){
      console.error(err)
      this.coralLoading = false
    }
    finally{
      this.coralLoading = false
    }
  }
  },

})