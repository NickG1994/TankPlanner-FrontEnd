<template>
  <div>
    <div class="card">
      <div class="cardGrid">
        <TransitionGroup name="card-list">
        <div
          v-for="item in visibleCards"
          :key="item.species_id ?? item.species_common_name ?? item.species_type"
          class="card-item group rounded-[1.5rem] border border-cyan-200/70 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl"
        >
          <div class="badge-container">
            <div class="badge">
              <span class="badge-item">{{ item?.species_type }}</span>
              <span class="badge-item">{{ item?.care_level }}</span>
            </div>
          </div>

          <div class="image-wrap">
            <img
              class="card-image"
              :src="`http://${$config.public.apiBase}/${item?.website_img_url}`"
              :alt="item?.species_common_name || 'Species image'"
            />
          </div>

          <div class="card-content">
            <h6 class="common-name">{{ item?.species_common_name }}</h6>
            <p class="description">{{ item?.description?.slice(0, 255) }} ...</p>

            <NuxtLink class="btn" :to="`/species/${item?.species_id}`">
              View details
            </NuxtLink>
          </div>
        </div>
        </TransitionGroup>
      </div>

      <div class="pagination" v-if="totalButtons > 1">
        <button
          v-for="(button, index) in paginationButtons"
          :key="`${button}-${index}`"
          type="button"
          :class="[
            'min-w-11 rounded-full px-4 py-2 text-sm font-semibold text-white transition',
            button === '...' ? 'cursor-default bg-slate-800/80 opacity-60' : button === currIndex ? 'bg-cyan-700' : 'bg-cyan-500 hover:bg-cyan-400'
          ]"
          :disabled="button === '...'
          "
          @click="goToPage(button)"
        >
          {{ button }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue'

interface CardItem {
  species_id?: string | number
  species_common_name?: string
  species_type?: string
  care_level?: string
  website_img_url?: string
  description?: string
}

const visibleCardsPerSlide = ref(12)
const currIndex = ref(1)
const runtimeConfig = useRuntimeConfig()

const props = defineProps<{
  cardData?: CardItem[]
}>()

const totalButtons = computed(() => {
  if (!props.cardData?.length || !visibleCardsPerSlide.value) return 0
  return Math.ceil(props.cardData.length / visibleCardsPerSlide.value)
})

const visibleCards = computed(() => {
  if (!props.cardData?.length) return []

  const start = (currIndex.value - 1) * visibleCardsPerSlide.value
  const end = start + visibleCardsPerSlide.value

  return props.cardData.slice(start, end)
})

const paginationButtons = computed(() => {
  const total = totalButtons.value
  const current = currIndex.value

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  if (current <= 3) {
    return [1, 2, 3, 4, '...', total]
  }

  if (current >= total - 2) {
    return [1, '...', total - 3, total - 2, total - 1, total]
  }

  return [1, '...', current - 1, current, current + 1, '...', total]
})

const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600"><rect width="900" height="600" fill="%230f172a"/><circle cx="450" cy="260" r="120" fill="%2300bcd4" opacity="0.8"/><path d="M260 420c44-88 159-118 290-82" stroke="%23f8fafc" stroke-width="18" fill="none" stroke-linecap="round"/></svg>'

  if (imagePath.startsWith('http')) return imagePath

  return `${runtimeConfig.public.apiBase}/${imagePath}`.replace(/([^:]\/)\/{2,}/g, '$1/')
}

const goToPage = (page: number | string) => {
  const selectedPage = typeof page === 'string' ? Number(page) : page
  if (!Number.isInteger(selectedPage) || selectedPage < 1 || selectedPage > totalButtons.value) return
  currIndex.value = Math.min(Math.max(selectedPage, 1), totalButtons.value)
}

watch(totalButtons, (total) => {
  if (total && currIndex.value > total) {
    currIndex.value = total
  }
})
</script>

<style>
.cardGrid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2rem;
}

@media (min-width: 768px) {
  .cardGrid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1280px) {
  .cardGrid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.card-item {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.badge-container {
  position: absolute;
  display: flex;
  justify-content: flex-end;
  padding: 0 0.75rem;
  z-index: 10;
  top: 12px;
  right: 0;
  left: 0;
}

.badge {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.badge-item {
  border-radius: 9999px;
  background: rgba(3, 105, 161, 0.9);
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fff;
  box-shadow: 0 10px 20px rgba(8, 15, 25, 0.15);
  backdrop-filter: blur(8px);
}

.image-wrap {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #f1f5f9;
}

.card-image {
  height: 100%;
  width: 100%;
  object-fit: cover;
  transition: transform 300ms ease;
}

.card-item:hover .card-image {
  transform: scale(1.05);
}

.card-content {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem 1.5rem 1.5rem;
}

.card-content > * {
  margin: 0;
}

.card-content > *:last-child {
  margin-top: auto;
}

.common-name {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #0369a1;
}

.description {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #475569;
}

.btn {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: #0891b2;
  padding: 0.5rem 1rem;
  font-weight: 500;
  color: #fff;
  transition: background 200ms ease, box-shadow 200ms ease;
  cursor: pointer;
}

.btn:hover {
  background: #0e7490;
  box-shadow: 0 12px 24px rgba(8, 15, 25, 0.15);
}

.pagination {
  @apply flex flex-wrap justify-center gap-1 overflow-auto p-4
}

.pagination button {
  border-radius: 0.5rem;
  padding: 1rem;
  color: #fff;
}

.hide-buttons {
  display: none;
}

.display-buttons {
  display: block;
}

.card-list-enter-from, .card-list-leave-from {
  opacity: 0;
  transform: translateY(30px);
}

.card-list-enter-active, .card-list-active, .card-list-move {
  transition: all 500ms ease-in;
}

.card-leave-active {
  position: absolute;
}
</style>