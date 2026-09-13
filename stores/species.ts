import { defineStore } from 'pinia'

export const useSpeciesStore = defineStore('speciesStore', {
  state: () => ({
    species: null as unknown,
    selectSpecies: null as unknown,
    loading: false,
    coralLoading: false,
    error: null as unknown
  }),
  actions: {
    async fetchSpecies() {
      const runtimeConfig = useRuntimeConfig()

      this.loading = true
      this.error = null

      try {
        const data = await $fetch(`${runtimeConfig.public.baseURL}/species/all`)
        this.species = data
        console.log(this.species)
      } catch (err) {
        this.error = err
        this.loading = false
        console.error('Fetch error:', err)
      } finally {
        this.loading = false
      }
    },

    async fetchCorals() {
      const runtimeConfig = useRuntimeConfig()
      this.loading = true

      try {
        const data = await $fetch(`${runtimeConfig.public.baseURL}/species/corals`)
        this.species = data
      } catch (err) {
        console.error(err)
        this.loading = false
        this.error = err
      } finally {
        this.loading = false
      }
    },

    async fetchFish() {
      const runTimeConfig = useRuntimeConfig()
      this.loading = true

      try {
        const data = await $fetch(`${runTimeConfig.public.baseURL}/species/fish`)
        this.species = data
      } catch (err) {
        this.loading = false
        this.error = err
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})