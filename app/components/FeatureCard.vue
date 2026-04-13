<template>
  <div class="bg-white shadow rounded p-4">
    <h4 class="font-semibold mb-2">{{ title }}</h4>
    <p class="text-sm text-gray-600">{{ desc }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  desc: String
})
</script>
