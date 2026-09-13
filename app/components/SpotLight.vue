<template>
  <section class="overflow-hidden rounded-[2rem] bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-600/10 p-6 shadow-sm">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">{{ title }}</p>
        <h3 class="mt-2 text-2xl font-bold text-white">{{ subtitle }}</h3>
      </div>

      <div class="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">
        Featured pick
      </div>
    </div>

    <transition name="fade-slide" mode="out-in">
      <div
        :key="activeItem?.name || activeItem?.species_common_name || 'featured'"
        class="mt-6 flex flex-col gap-6 overflow-hidden rounded-[1.5rem] bg-slate-950/70 p-0 lg:flex-row"
      >
        <div class="h-64 w-full overflow-hidden bg-slate-800 lg:h-auto lg:w-[42%]">
          <img
            :src="activeItemImage"
            :alt="activeItemName"
            class="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
        </div>

        <div class="flex flex-1 flex-col justify-between p-6 lg:p-8">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">{{ activeItemType }}</p>
            <h4 class="mt-3 text-2xl font-semibold text-white">{{ activeItemName }}</h4>
            <p class="mt-3 text-sm leading-7 text-slate-300">{{ activeItemDescription }}</p>
          </div>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <button class="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              View details
            </button>
            <button
              class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              @click="rotateSpotlight"
            >
              Next pick
            </button>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'

interface SpotlightItem {
  name?: string
  type?: string
  description?: string
  image?: string
  species_common_name?: string
  website_img_url?: string
}

const props = withDefaults(defineProps<{
  title?: string
  subtitle?: string
  items?: SpotlightItem[]
}>(), {
  title: 'Spotlight',
  subtitle: 'A quick look at the most exciting species in this collection.',
  items: () => [
    {
      name: 'Clownfish',
      type: 'Marine Fish',
      description: 'A classic reef standout with bold color and easy care.',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Torch Coral',
      type: 'LPS Coral',
      description: 'A flowing, vibrant coral that adds movement to the tank.',
      image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Cleaner Shrimp',
      type: 'Invertebrate',
      description: 'A helpful and charismatic cleanup crew favorite.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
    }
  ]
})

const fallbackImage = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600"><rect width="900" height="600" fill="%230f172a"/><circle cx="450" cy="260" r="120" fill="%2300bcd4" opacity="0.8"/><path d="M260 420c44-88 159-118 290-82" stroke="%23f8fafc" stroke-width="18" fill="none" stroke-linecap="round"/></svg>'

const spotlightItems = computed(() => (Array.isArray(props.items) ? props.items : []).slice(0, 3))
const activeIndex = ref(0)

const activeItem = computed(() => spotlightItems.value[activeIndex.value] ?? spotlightItems.value[0])
const activeItemName = computed(() => activeItem.value?.species_common_name || activeItem.value?.name || 'Featured species')
const activeItemType = computed(() => activeItem.value?.type || 'Featured species')
const activeItemDescription = computed(() => activeItem.value?.description || 'A featured marine species is loading...')
const activeItemImage = computed(() => {
  const image = activeItem.value?.image || activeItem.value?.website_img_url
  if (!image) return fallbackImage
  return image.startsWith('http') ? image : `http://${useRuntimeConfig().public.apiBase}/${image}`
})

const rotateSpotlight = () => {
  if (!spotlightItems.value.length) return
  activeIndex.value = (activeIndex.value + 1) % spotlightItems.value.length
}
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.35s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(12px);
}

.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style>