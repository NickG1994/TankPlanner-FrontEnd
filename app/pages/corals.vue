<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import CoralBody from '~/components/Coral/CoralBody.vue'

</script>

<template>
  <div class="bg-slate-950 text-white min-h-screen flex flex-col">
    <SiteHeader />
    <main class="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
      <CoralBody />
    </main>
    <SiteFooter />
  </div>
</template>


