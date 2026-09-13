<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <SiteHeader />
    <main class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12">
      <section class="rounded-[2rem] border border-cyan-200/70 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-600/10 p-8">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Reef journal</p>
        <h2 class="mt-3 text-3xl font-bold sm:text-4xl">Latest guides for new and seasoned reef keepers</h2>
        <p class="mt-3 max-w-2xl text-base leading-7 text-slate-300">
          Read practical notes on tank setup, species care, and coral compatibility from our growing library.
        </p>
      </section>

      <section class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="post in posts" :key="post.title" class="rounded-[1.5rem] border border-slate-800 bg-slate-900/80 p-6 shadow-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">{{ post.tag }}</p>
          <h3 class="mt-3 text-xl font-semibold text-white">{{ post.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-slate-400">{{ post.summary }}</p>
          <NuxtLink :to="post.link" class="mt-5 inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200">
            Read article →
          </NuxtLink>
        </article>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'

const posts = [
  {
    tag: 'Care',
    title: 'How to sequence a reef tank build',
    summary: 'A simple order of operations for adding fish, corals, and cleanup crew without overloading the system.',
    link: '/species'
  },
  {
    tag: 'Compatibility',
    title: 'Choosing fish that work well together',
    summary: 'Explore the basics of temperament, aggression, and tank size before introducing new fish.',
    link: '/fish'
  },
  {
    tag: 'Corals',
    title: 'The easiest beginner coral options',
    summary: 'A practical guide to hardy coral choices for stable reef systems and lower maintenance setups.',
    link: '/corals'
  }
]
</script>
