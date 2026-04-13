export interface SpeciesPayload {
  science_name: string
  common_name?: string
  species_family?: string
  Species_Type?: string
  coral_type?: string
  species_care_level?: string
  PhRange?: string
  AmmoniaRange?: string
  NitriteRange?: string
  NitrateRange?: string
  species_temp_range?: string
  species_max_adult_size?: string
  species_region?: string
  species_diet?: string
  species_temperment?: string
  species_reef_safe?: number
  species_venmous?: boolean
  last_updated?: string
  species_img_src?: string | string[]
  species_local_src?: string
  species_salinity_range?: string
  fish_desc?: string
  species_min_tank_size?: string
  pCoralFlow?: string
  pCoralPar?: string
}
