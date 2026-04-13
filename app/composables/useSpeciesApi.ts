import { useApiClient } from './useApiClient'
import type { SpeciesPayload } from '~/types/species'

export function useSpeciesApi() {
  const client = useApiClient()

  async function postSpecies(payload: SpeciesPayload) {
    const res = await client.post('/api/species', payload)
    return res.data
  }

  return { postSpecies }
}
