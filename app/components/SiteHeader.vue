<script setup>
  const login = () => {
    // Implement login functionality
    console.log("Logging in...");
  }


</script>

<template>
  <header class="bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
    <div class="max-w-6xl mx-auto flex items-center justify-between p-4">
      <h1 class="text-2xl font-semibold">Complete Marine Species Database</h1>
      <nav class="space-x-4">
        <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
        <NuxtLink to="/species/" class="hover:underline">Species</NuxtLink>
        <NuxtLink to="/corals" class="hover:underline">Corals</NuxtLink>
        <NuxtLink to="/fish" class="hover:underline">Fish</NuxtLink>
        <NuxtLink to="/tank-planner" class="hover:underline">Tank Planner</NuxtLink>
        <NuxtLink to="/blog" class="hover:underline">Blog</NuxtLink>
      </nav>
      <div class="menu relative group py-2">

        <div class="icon-container">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor" class="text-white/90">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
        </div>
        
        <div class="menu-content">
          <div class="menu-item">
            <button @click="login" class="username">Login</button>
            <button class="logout-button">Logout</button>
          </div>
        </div>

      </div>
    </div>

  </header>
</template>

<style scoped>

.menu {
  @apply flex items-center justify-around;
}

.icon-container {
  @apply flex items-center cursor-pointer focus:outline-none;
}

.menu-content {
  @apply absolute right-4 w-48 bg-white rounded-md shadow-lg py-2 z-10 hidden group-hover:block top-full;
}

.menu-item {
  @apply py-3 text-black;
}

.logout-button, .username {
  @apply w-full text-left px-4 py-2 hover:bg-teal-50 hover:text-teal-700 transition;
}

</style>


