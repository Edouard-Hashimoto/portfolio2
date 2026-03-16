<script setup>
const { data: projects } = await useFetch('/api/projects')

const hoverIndex = ref(null)
</script>

<template>
  <div class="relative bg-vn-black min-h-screen pt-24 md:pt-32 pb-24 md:pb-40">
    <!-- SVG BACKGROUND -->
    <div class="fixed inset-0 z-0 select-none overflow-hidden opacity-40 pointer-events-none">
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="redGlowPage" cx="20%" cy="30%" r="50%" fx="20%" fy="30%">
            <stop offset="0%" stop-color="#ff0000" stop-opacity="0.15" />
            <stop offset="100%" stop-color="#0a0a0a" stop-opacity="0" />
          </radialGradient>
        </defs>

        <rect width="100%" height="100%" fill="#0a0a0a" />
        <circle cx="20%" cy="30%" r="800" fill="url(#redGlowPage)" />
        
        <!-- Subtle Concentric Circles -->
        <g fill="none" stroke="#ff0000" stroke-width="0.5" stroke-opacity="0.05">
          <circle cx="20%" cy="30%" r="150" />
          <circle cx="20%" cy="30%" r="400" />
          <circle cx="20%" cy="30%" r="700" />
        </g>

        <!-- White "Slash" Elements -->
        <path d="M1500 800 Q 1800 600 2200 1100" stroke="white" stroke-width="40" fill="none" opacity="0.03" stroke-linecap="round" />
        <path d="M1400 600 Q 1700 400 2100 900" stroke="white" stroke-width="20" fill="none" opacity="0.02" stroke-linecap="round" />
      </svg>
    </div>

    <!-- Main Content -->
    <main class="relative z-10 px-6 sm:px-10 md:px-24 max-w-7xl mx-auto">
      <div class="mb-16 md:mb-24 flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-vn-white/10 pb-8 md:pb-12">
        <div>
          <div class="text-vn-red font-mono tracking-[0.4em] text-[10px] uppercase mb-4 animate-pulse">
            [ DIRECTORY_ACCESS // GRANTED ]
          </div>
          <h1 class="text-5xl sm:text-6xl md:text-8xl font-display italic uppercase tracking-tighter text-vn-white leading-none">
            ARCHIVES <span class="text-vn-red">//</span> <span class="text-vn-white opacity-40">003</span>
          </h1>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-vn-white">
        <NuxtLink v-for="(project, index) in projects" :key="project.id" 
             :to="`/projets/${project.id}`"
             class="vn-box group cursor-pointer transition-all duration-700 hover:border-vn-red/40 block"
             @mouseenter="hoverIndex = index"
             @mouseleave="hoverIndex = null">
          
          <div class="relative aspect-video overflow-hidden mb-8 border border-white/5 bg-zinc-950">
            <div class="absolute inset-0 flex items-center justify-center">
               <img v-if="project.image_url" :src="project.image_url" :alt="project.title" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-40 group-hover:opacity-100" />
               <div v-else class="text-5xl font-display italic text-vn-white/5 uppercase">{{ project.title.substring(0, 2) }}</div>
            </div>
            <!-- Overlay effects -->
            <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            <div class="absolute inset-0 bg-vn-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>

          <div class="flex flex-col gap-4">
            <div class="flex justify-between items-center">
              <span class="text-[9px] font-bold tracking-[0.4em] text-vn-red uppercase">Entry #{{ index < 9 ? '0' : '' }}{{ index + 1 }}</span>
              <span class="text-[9px] font-light tracking-[0.2em] text-vn-white/20 uppercase">STABLE_V1.0</span>
            </div>
            
            <h2 class="text-3xl font-display italic tracking-wide group-hover:text-vn-red transition-colors duration-500">
              {{ project.title }}
            </h2>
            
            <p class="text-sm font-light text-vn-white/40 leading-relaxed line-clamp-3 h-15">
              {{ project.description }}
            </p>
          </div>

          <!-- Bottom Footer of the Card -->
          <div class="mt-10 pt-6 border-t border-white/5 flex justify-between items-center">
             <div class="flex gap-2">
                <div class="w-1.5 h-1.5 bg-vn-red"></div>
                <div class="w-1.5 h-1.5 bg-vn-white/10"></div>
                <div class="w-1.5 h-1.5 bg-vn-white/10"></div>
             </div>
             <div class="text-[10px] font-bold tracking-[0.3em] uppercase text-vn-white/30 group-hover:text-vn-white transition-colors">
               Explorer →
             </div>
          </div>
        </NuxtLink>
      </div>
      
      <!-- Quick Navigation -->
      <div class="mt-20 md:mt-32 pt-12 md:pt-20 border-t border-white/5 flex justify-center">
         <NuxtLink to="/" class="group relative px-8 md:px-16 py-4 md:py-5 border border-vn-white/10 overflow-hidden text-center w-full sm:w-auto">
            <span class="absolute inset-0 w-0 bg-vn-white/80 transition-all duration-500 group-hover:w-full"></span>
            <span class="relative text-[10px] tracking-[0.6em] font-bold uppercase text-vn-white group-hover:text-black transition-colors">Retour au HUB principal</span>
         </NuxtLink>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Page specific styling for cards to maintain the glass layout */
.vn-box {
  background: linear-gradient(135deg, rgba(15,15,15,0.7) 0%, rgba(5,5,5,0.9) 100%);
  @apply backdrop-blur-md;
}
</style>
