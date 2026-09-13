<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <SiteHeader />
    <main class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12">
      <section>
        <field>
          <
        </field>  
      </section>
      <section>

      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'

const tankSize = ref(90)
const speciesCount = ref(4)
const experienceLevel = ref('intermediate')

const recommendedVolume = computed(() => Math.max(60, tankSize.value + speciesCount.value * 10))
const focusArea = computed(() => {
  if (experienceLevel.value === 'beginner') return 'Stable water quality'
  if (experienceLevel.value === 'advanced') return 'High-flow coral zones'
  return 'Balanced reef chemistry'
})

const nextStep = computed(() => {
  if (speciesCount.value > 6) return 'Add a sump and more flow'
  if (experienceLevel.value === 'beginner') return 'Start with hardy species'
  return 'Layer rockwork and filtration'
})

const plannerSummary = computed(() => {
  if (tankSize.value < 60) {
    return {
      title: 'Compact tank plan',
      description: 'A smaller setup works well for a focused community tank with fewer species and careful flow management.'
    }
  }

  if (speciesCount.value > 6) {
    return {
      title: 'High-diversity plan',
      description: 'Your plan is best suited for a larger system with strong filtration, stable chemistry, and ample room for growth.'
    }
  }

  return {
    title: 'Balanced reef plan',
    description: 'This setup should support a healthy mix of corals and fish with room for stable maintenance and gradual expansion.'
  }
})
</script>
