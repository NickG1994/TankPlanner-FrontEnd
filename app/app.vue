<template>
  <div id="app">
    <NuxtPage />
  </div>
</template>

<style>
    #app {
      @apply bg-slate-950
    }

  .page-enter-active,
  .page-leave-active{
    transition: all 0.4s;
  }
  .page-enter-from,
  .page-leave-to{
    opacity: 0;
    filter:blur(1.5rem);
  }
</style>
