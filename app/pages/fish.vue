<template>
  <div class="bg-slate-950 text-white min-h-screen flex flex-col">
    <SiteHeader />
    <main class="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
      <FishBody />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import { storeToRefs } from 'pinia'
import FishBody from '~/components/Fish/FishBody.vue'
</script>
