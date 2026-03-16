<script setup>
const { data: projects } = await useFetch('/api/projects')

const name = "EDOUARD HASHIMOTO"
const role = "DÉVELOPPEUR WEB"
const bio = "Étudiant en troisième année de MMi, passionné par la création et l'optimisation de sites et d'applications web. J'explore constamment les nouvelles technologies pour repousser les limites du possible."

const hoverIndex = ref(null)
</script>

<template>
  <div class="relative bg-vn-black min-h-screen">
    <!-- Hero Section -->
    <main class="flex-grow flex flex-col pt-20">
      <section class="relative min-h-[90vh] py-24 md:py-0 flex items-center px-6 sm:px-10 md:px-24 overflow-hidden">
        
        <!-- SVG BACKGROUND (Inspired by the image) -->
        <div class="absolute inset-0 z-0 select-none overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="redGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stop-color="#ff0000" stop-opacity="0.3" />
                <stop offset="60%" stop-color="#660000" stop-opacity="0.1" />
                <stop offset="100%" stop-color="#0a0a0a" stop-opacity="0" />
              </radialGradient>
              
              <filter id="noiseFilter">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
              </filter>
            </defs>

            <!-- Base Layer -->
            <rect width="100%" height="100%" fill="#0a0a0a" />
            
            <!-- Red Focal Point -->
            <circle cx="50%" cy="40%" r="600" fill="url(#redGlow)" />
            
            <!-- Concentric Circles (Faint) -->
            <g fill="none" stroke="#ff0000" stroke-width="1" stroke-opacity="0.15">
              <circle cx="50%" cy="40%" r="100" />
              <circle cx="50%" cy="40%" r="200" />
              <circle cx="50%" cy="40%" r="350" />
              <circle cx="50%" cy="40%" r="550" />
              <circle cx="50%" cy="40%" r="800" />
            </g>

            <!-- White "Slash" Elements -->
            <path d="M-100 800 Q 400 600 800 1100" stroke="white" stroke-width="40" fill="none" opacity="0.1" stroke-linecap="round" />
            <path d="M-200 600 Q 300 400 700 900" stroke="white" stroke-width="20" fill="none" opacity="0.05" stroke-linecap="round" />
            <path d="M1500 -100 Q 1800 400 2200 600" stroke="white" stroke-width="60" fill="none" opacity="0.08" stroke-linecap="round" />
            <path d="M1700 200 Q 1900 600 2100 800" stroke="white" stroke-width="30" fill="none" opacity="0.04" stroke-linecap="round" />
            
            <!-- Swirl Lines (Top Left) -->
            <path d="M200 100 A 800 800 0 0 1 1000 900" fill="none" stroke="white" stroke-width="2" stroke-opacity="0.1" stroke-dasharray="10 20" />
            <path d="M100 200 A 900 900 0 0 1 1100 1000" fill="none" stroke="white" stroke-width="1" stroke-opacity="0.05" />

            <!-- Red Accents -->
            <path d="M0 400 L 400 0" stroke="#cc0000" stroke-width="1" stroke-opacity="0.3" />
            <path d="M1920 600 L 1520 1080" stroke="#cc0000" stroke-width="1" stroke-opacity="0.3" />

            <!-- Grain/Noise Overlay -->
            <rect width="100%" height="100%" filter="url(#noiseFilter)" opacity="0.05" />
          </svg>
        </div>

        <!-- Content -->
        <div class="relative z-20 max-w-4xl w-full">
          <div class="mb-4 md:mb-6 text-vn-red font-mono tracking-[0.1em] md:tracking-[0.3em] text-[9px] md:text-xs animate-pulse flex items-center gap-2 flex-wrap">
            <span class="w-1.5 h-1.5 md:w-2 md:h-2 bg-vn-red rounded-full flex-shrink-0"></span>
            [ CONNECTION_STABLE // SYSTEM_READY ]
          </div>
          
          <h1 class="text-5xl sm:text-7xl md:text-9xl font-display italic leading-none mb-4 uppercase tracking-tighter">
            <span class="block text-vn-white">EDOUARD</span>
            <span class="block text-vn-red translate-x-4 md:translate-x-12">HASHIMOTO</span>
          </h1>
          
          <h2 class="text-sm sm:text-lg md:text-2xl font-light tracking-[0.2em] md:tracking-[0.5em] text-vn-white/40 mb-8 md:mb-12 uppercase">
            {{ role }}
          </h2>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start mt-8 md:mt-0">
            <!-- Dialogue Style Box -->
            <div class="vn-box group">
              <div class="absolute -top-3 left-4 bg-vn-red text-[10px] px-2 py-0.5 font-bold tracking-[0.2em] text-white">
                USER_BIO
              </div>
              <p class="text-lg leading-relaxed font-light font-minimal text-vn-white/90">
                {{ bio }}
              </p>
              <div class="mt-4 flex justify-end">
                <span class="text-vn-red animate-bounce">▼</span>
              </div>
            </div>

            <div class="flex flex-col gap-6 pt-4">
              <p class="text-[11px] md:text-sm font-light tracking-[0.15em] md:tracking-widest text-vn-white/30 uppercase leading-loose">
                Spécialisation en développement web.<br>
                Exploration constante des technologies.<br>
                Optimisation & Performance.
              </p>
              <div>
                <a href="#projets" class="group relative inline-block px-8 md:px-12 py-4 md:py-5 overflow-hidden border border-vn-white/10 text-center w-full sm:w-auto">
                  <span class="absolute inset-0 w-0 bg-vn-red/80 transition-all duration-500 ease-out group-hover:w-full"></span>
                  <span class="relative text-xs tracking-[0.5em] group-hover:text-white transition-colors uppercase font-bold">
                    Accéder aux projets
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Scroll Indicator -->
        <div class="absolute bottom-10 left-6 md:left-12 hidden sm:flex flex-col items-center gap-4 opacity-20 hover:opacity-100 transition-opacity">
          <span class="[writing-mode:vertical-lr] text-[10px] tracking-[0.5em] uppercase">Scroll</span>
          <div class="w-[1px] h-12 bg-gradient-to-b from-vn-white to-transparent"></div>
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projets" class="py-24 md:py-40 px-6 sm:px-10 md:px-24 bg-vn-black relative z-10 border-t border-vn-red/10">
        <div class="mb-16 md:mb-24 flex items-end justify-between border-b border-vn-white/5 pb-8">
          <div>
            <h2 class="text-3xl sm:text-4xl md:text-5xl font-display italic uppercase tracking-tighter mb-2 text-vn-white">
              Archives <span class="text-vn-red">//</span> Projets
            </h2>
            <p class="text-[9px] md:text-xs tracking-[0.1em] md:tracking-[0.3em] font-light text-vn-white/30 uppercase italic">Selection de travaux récents</p>
          </div>
          <div class="text-7xl font-display italic text-vn-white/5 select-none hidden md:block">
            PROJECTS_03
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-vn-white">
          <NuxtLink v-for="(project, index) in projects?.slice(0, 3)" :key="project.id" 
               :to="`/projets/${project.id}`"
               class="vn-box group cursor-pointer transition-all duration-700 hover:border-vn-red/40 block"
               @mouseenter="hoverIndex = index"
               @mouseleave="hoverIndex = null">
            
            <div class="relative aspect-[4/3] overflow-hidden mb-6 border border-white/5">
              <div class="w-full h-full bg-zinc-900 flex items-center justify-center overflow-hidden">
                <img v-if="project.image_url" :src="project.image_url" :alt="project.title" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                <div v-else class="text-4xl font-display italic text-vn-white/10">{{ project.title }}</div>
              </div>
              <div class="absolute inset-0 bg-vn-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div class="flex items-start justify-between gap-4">
              <div>
                <div class="text-[10px] tracking-widest text-vn-red mb-2 uppercase font-bold">PROJET #0{{ index + 1 }}</div>
                <h3 class="text-2xl font-display italic mb-3 tracking-wide group-hover:text-vn-white transition-colors text-vn-white/80">
                  {{ project.title }}
                </h3>
                <p class="text-sm font-light text-vn-white/40 line-clamp-2 leading-relaxed">
                  {{ project.description }}
                </p>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[9px] tracking-[0.3em] text-vn-white/20 uppercase">
              <span>System.load(proj_v1)</span>
              <span class="text-vn-red opacity-0 group-hover:opacity-100 transition-opacity">Consulter →</span>
            </div>
          </NuxtLink>
        </div>

        <!-- See More Button -->
        <div class="mt-16 md:mt-20 flex justify-center">
          <NuxtLink to="/projets" class="group relative px-8 md:px-16 py-4 md:py-5 border border-vn-white/10 overflow-hidden text-center w-full sm:w-auto">
            <span class="absolute inset-0 w-0 bg-vn-white/80 transition-all duration-500 group-hover:w-full"></span>
            <span class="relative text-[10px] tracking-[0.6em] font-bold uppercase text-vn-white group-hover:text-black transition-colors">Explorer l'archive complète</span>
          </NuxtLink>
        </div>
      </section>
    </main>
  </div>
</template>
