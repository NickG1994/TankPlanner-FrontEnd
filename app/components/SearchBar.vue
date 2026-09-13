<template>
  <div class="mx-auto w-full max-w-5xl px-4">
    <div class="rounded-[2rem] border border-cyan-200/70 bg-slate-950/95 p-3 shadow-[0_20px_70px_-20px_rgba(0,188,212,0.35)]">
      <label class="flex items-center gap-3 rounded-[1.5rem] bg-white px-4 py-3 shadow-inner">
        <svg class="h-5 w-5 shrink-0 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>

        <input
          v-model="searchValue"
          :placeholder="placeholder"
          type="text"
          class="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
        
        <span v-if="searchValue" class="rounded-full bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-cyan-700 whitespace-nowrap">
          {{ searchValue.length }} chars
        </span>
      </label>
    </div>
  </div>
</template>

<script lang="ts" setup>
const searchValue = defineModel<string>({ default: '' })

withDefaults(defineProps<{ placeholder?: string }>(), {
  placeholder: 'Search for a species...'
})
</script>
