<template>
  <div class="rounded-[1.5rem] border border-cyan-200/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <h4 class="mb-2 text-lg font-semibold text-slate-900">{{ title }}</h4>
    <p class="text-sm leading-6 text-slate-600">{{ desc }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  desc?: string
}>()
</script>
