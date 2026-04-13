<template>
  <div class="min-h-screen flex flex-col bg-slate-950 text-white overflow-hidden">
    <SiteHeader />

    <main class="flex-1">

      <!-- HERO SECTION -->
      <section class="relative">
        <div class="absolute inset-0 bg-gradient-to-br from-cyan-600/20 via-blue-700/20 to-purple-800/20 blur-3xl"></div>

        <div class="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">

          <!-- Hero text -->
          <div>
            <div class="inline-block px-4 py-1 mb-4 text-sm bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/30">
              Scientific Marine Species Database
            </div>

            <h1 class="text-5xl font-bold leading-tight mb-6">
              Build, Plan, and Manage Your Reef Tank With Confidence
            </h1>

            <p class="text-slate-300 text-lg mb-8">
              Explore verified marine species taxonomy, coral classifications, and care requirements.
              Plan your reef ecosystem, ensure compatibility, and create the perfect marine environment.
            </p>

            <div class="flex flex-wrap gap-4">
              <NuxtLink
                to="/species"
                class="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg transition shadow-lg shadow-cyan-500/20"
              >
                Browse Species
              </NuxtLink>

              <NuxtLink
                to="/tank-planner"
                class="border border-cyan-400 hover:bg-cyan-500/10 px-6 py-3 rounded-lg transition"
              >
                Open Tank Planner
              </NuxtLink>
            </div>

            <!-- Stats -->
            <div class="flex gap-8 mt-10 text-sm text-slate-400">
              <div>
                <div class="text-2xl font-bold text-white">Scientific</div>
                Verified taxonomy
              </div>

              <div>
                <div class="text-2xl font-bold text-white">Care</div>
                Reef parameters
              </div>

              <div>
                <div class="text-2xl font-bold text-white">Compatibility</div>
                Tank planning
              </div>
            </div>
          </div>

          <!-- Hero cards -->
          <div class="grid grid-cols-2 gap-4">

            <div class="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10 hover:border-cyan-400 transition">
              <div class="text-cyan-400 text-sm mb-1">Corals</div>
              <div class="font-semibold text-lg">SPS, LPS, Soft</div>
              <div class="text-slate-400 text-sm">Lighting, flow, care data</div>
            </div>

            <div class="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10 hover:border-cyan-400 transition">
              <div class="text-cyan-400 text-sm mb-1">Fish</div>
              <div class="font-semibold text-lg">Reef Safe Guide</div>
              <div class="text-slate-400 text-sm">Compatibility & behavior</div>
            </div>

            <div class="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10 hover:border-cyan-400 transition">
              <div class="text-cyan-400 text-sm mb-1">Taxonomy</div>
              <div class="font-semibold text-lg">Scientific Classification</div>
              <div class="text-slate-400 text-sm">Genus, family, order</div>
            </div>

            <div class="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10 hover:border-cyan-400 transition">
              <div class="text-cyan-400 text-sm mb-1">Tank Planner</div>
              <div class="font-semibold text-lg">Compatibility Engine</div>
              <div class="text-slate-400 text-sm">Plan before you buy</div>
            </div>

          </div>

        </div>
      </section>

      <!-- FEATURES SECTION -->
      <section class="max-w-7xl mx-auto px-6 py-20">

        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold mb-4">
            Complete Marine Species Platform
          </h2>
          <p class="text-slate-400 max-w-2xl mx-auto">
            Built using real marine biology taxonomy and structured reef care data.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div class="feature-card">
            <h3>Scientific Taxonomy</h3>
            <p>Verified genus, family, and classification using marine registry databases.</p>
          </div>

          <div class="feature-card">
            <h3>Care Requirements</h3>
            <p>Temperature, salinity, pH, lighting, and flow requirements per species.</p>
          </div>

          <div class="feature-card">
            <h3>Coral Classification</h3>
            <p>Automatically categorized as SPS, LPS, Soft, Zoanthid, Mushroom, or Gorgonian.</p>
          </div>

          <div class="feature-card">
            <h3>Compatibility Engine</h3>
            <p>Ensure species compatibility before adding to your aquarium.</p>
          </div>

        </div>

      </section>

      <!-- CORAL TYPES -->
<!-- CORAL TYPES -->
<section class="bg-slate-900 py-20">
  <div class="max-w-7xl mx-auto px-6">

    <h2 class="text-3xl font-bold mb-4 text-center">
      Explore Corals by Type
    </h2>

    <p class="text-slate-400 text-center max-w-3xl mx-auto mb-12">
      Corals are classified based on skeletal structure, polyp size, and growth behavior.
      Each coral species includes lighting requirements, flow needs, and scientific taxonomy
      to help you choose the right coral for your reef ecosystem.
    </p>


    <!-- Coral Type Cards -->
    <div class="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">

      <CoralCard title="SPS Corals" link="/corals?type=SPS"
        desc="High-light, fast-growing corals with rigid calcium skeletons." />

      <CoralCard title="LPS Corals" link="/corals?type=LPS"
        desc="Large flowing polyps with moderate care requirements." />

      <CoralCard title="Soft Corals" link="/corals?type=Soft"
        desc="Flexible corals ideal for beginners and stable reef tanks." />

      <CoralCard title="Zoanthids" link="/corals?type=Zoanthid"
        desc="Colorful colonial corals that spread across rock surfaces." />

      <CoralCard title="Mushrooms" link="/corals?type=Mushroom"
        desc="Extremely hardy corals perfect for beginner reef keepers." />

      <CoralCard title="Gorgonians" link="/corals?type=Gorgonian"
        desc="Branching filter-feeding corals with natural reef movement." />

    </div>


    <!-- Coral Parameter Cards -->
    <div class="grid md:grid-cols-4 gap-6 mb-16">

      <div class="info-card">
        <h3>Lighting Requirements</h3>
        <p>
          Each coral includes recommended lighting intensity and PAR range
          to ensure proper photosynthesis and growth.
        </p>
      </div>

      <div class="info-card">
        <h3>Water Flow</h3>
        <p>
          Flow requirements help corals exchange nutrients, remove waste,
          and maintain tissue health.
        </p>
      </div>

      <div class="info-card">
        <h3>Water Chemistry</h3>
        <p>
          Includes temperature, salinity, alkalinity, and pH requirements
          for stable reef conditions.
        </p>
      </div>

      <div class="info-card">
        <h3>Scientific Classification</h3>
        <p>
          Verified genus, family, and taxonomy data ensures accurate
          coral identification.
        </p>
      </div>

    </div>


    <!-- Coral Learning Cards -->
    <div class="grid md:grid-cols-3 gap-6">

      <div class="learning-card">
        <h3>Beginner Corals</h3>
        <p class="text-slate-400 text-sm mb-4">
          Soft corals and mushrooms are ideal for new reef tanks due to their
          resilience and adaptability.
        </p>

        <NuxtLink to="/corals?difficulty=beginner"
          class="text-cyan-400 hover:text-cyan-300 text-sm">
          Browse beginner corals →
        </NuxtLink>
      </div>


      <div class="learning-card">
        <h3>Intermediate Corals</h3>
        <p class="text-slate-400 text-sm mb-4">
          LPS corals provide movement and color while requiring moderate care.
        </p>

        <NuxtLink to="/corals?difficulty=intermediate"
          class="text-cyan-400 hover:text-cyan-300 text-sm">
          Browse intermediate corals →
        </NuxtLink>
      </div>


      <div class="learning-card">
        <h3>Advanced Corals</h3>
        <p class="text-slate-400 text-sm mb-4">
          SPS corals require stable parameters, strong lighting, and precise care.
        </p>

        <NuxtLink to="/corals?difficulty=advanced"
          class="text-cyan-400 hover:text-cyan-300 text-sm">
          Browse advanced corals →
        </NuxtLink>
      </div>

    </div>


  </div>
</section>


      <!-- TANK PLANNER -->
      <section class="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        <div>
          <h2 class="text-3xl font-bold mb-4">
            Plan Your Tank Before You Buy
          </h2>

          <p class="text-slate-400 mb-6">
            Add species virtually and validate compatibility, tank size, and reef safety.
          </p>

          <ul class="space-y-3 text-slate-400">
            <li>✔ Compatibility validation</li>
            <li>✔ Tank size requirements</li>
            <li>✔ Environmental parameter matching</li>
            <li>✔ Reef safety warnings</li>
          </ul>

          <NuxtLink
            to="/tank-planner"
            class="inline-block mt-6 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg"
          >
            Launch Tank Planner
          </NuxtLink>

        </div>

        <div class="bg-gradient-to-br from-cyan-600/20 to-blue-800/20 p-8 rounded-xl border border-white/10">
          <div class="text-lg font-semibold mb-2">
            Compatibility Engine Preview
          </div>
          <div class="text-slate-400 text-sm">
            Visual warnings, compatibility scoring, and environmental matching.
          </div>
        </div>

      </section>


      <!-- BLOG SECTION -->
      <section class="bg-slate-900 py-20">
        <div class="max-w-7xl mx-auto px-6">

          <div class="flex justify-between items-center mb-10">
            <h2 class="text-3xl font-bold">
              Reef Guides and Insights
            </h2>

            <NuxtLink
              to="/blog"
              class="text-cyan-400 hover:text-cyan-300"
            >
              View all →
            </NuxtLink>
          </div>

          <div class="grid md:grid-cols-4 gap-6">

            <BlogCard title="Beginner Guide to Reef Tanks" />
            <BlogCard title="SPS vs LPS Explained" />
            <BlogCard title="Reef Safe Fish Guide" />
            <BlogCard title="Understanding Coral Lighting" />

          </div>

        </div>
      </section>


      <!-- CTA -->
      <section class="py-24 text-center">

        <h2 class="text-4xl font-bold mb-4">
          Start Building Your Reef Today
        </h2>

        <p class="text-slate-400 mb-8">
          Browse species, plan your tank, and manage your reef ecosystem.
        </p>

        <div class="flex justify-center gap-4">
          <NuxtLink
            to="/species"
            class="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-lg font-semibold"
          >
            Browse Species
          </NuxtLink>

          <NuxtLink
            to="/register"
            class="border border-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-500/10"
          >
            Create Account
          </NuxtLink>
        </div>

      </section>


    </main>

    <SiteFooter />
  </div>
</template>

<script setup>
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
</script>


<style scoped>

.feature-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 20px;
  border-radius: 12px;
  transition: 0.25s;
}

.feature-card:hover {
  border-color: rgb(34 211 238);
  transform: translateY(-4px);
}

.feature-card h3 {
  font-weight: 600;
  margin-bottom: 6px;
}

.feature-card p {
  color: rgb(148 163 184);
  font-size: 14px;
}

.info-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 20px;
  border-radius: 12px;
  transition: 0.25s;
}

.info-card:hover {
  border-color: rgb(34 211 238);
  transform: translateY(-4px);
}

.learning-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 20px;
  border-radius: 12px;
}

</style>