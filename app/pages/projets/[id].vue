<script setup>
const route = useRoute()
const { data: projects, error } = await useFetch('/api/projects')

// Filter the project by ID
const currentProject = computed(() => {
  if (!projects.value) return null
  return projects.value.find(p => p.id === parseInt(route.params.id))
})
</script>

<template>
  <div class="relative bg-vn-black min-h-screen pt-24 md:pt-32 pb-24 md:pb-40">
    <!-- SVG BACKGROUND -->
    <div class="fixed inset-0 z-0 select-none overflow-hidden opacity-30 pointer-events-none">
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="detailGlow" cx="80%" cy="20%" r="50%" fx="80%" fy="20%">
            <stop offset="0%" stop-color="#ff0000" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#0a0a0a" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="#0a0a0a" />
        <circle cx="80%" cy="20%" r="1000" fill="url(#detailGlow)" />
        
        <!-- Graphic lines -->
        <path d="M0 200 L 1920 200" stroke="white" stroke-width="1" opacity="0.05" />
        <path d="M400 0 L 400 1080" stroke="white" stroke-width="1" opacity="0.05" />
      </svg>
    </div>

    <main v-if="currentProject" class="relative z-10 px-6 sm:px-10 md:px-24 max-w-7xl mx-auto">
      <!-- Breadcrumbs / Status -->
      <div class="mb-12 flex items-center gap-4 text-[10px] font-mono tracking-[0.3em] text-vn-white/30 uppercase">
        <NuxtLink to="/projets" class="hover:text-vn-red transition-colors cursor-pointer">Archives</NuxtLink>
        <span>/</span>
        <span class="text-vn-red">Project_Data_{{ currentProject.id }}</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <!-- Project Info -->
        <div class="lg:col-span-12">
          <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-display italic uppercase tracking-tighter text-vn-white leading-none mb-8 break-words">
            {{ currentProject.title }}
          </h1>
        </div>

        <!-- Content Split -->
        <div class="lg:col-span-5 flex flex-col gap-12 order-2 lg:order-1">
          <div class="vn-box">
             <div class="absolute -top-3 left-4 bg-vn-red text-[10px] px-2 py-0.5 font-bold tracking-[0.2em] text-white uppercase">
                Description
              </div>
              <p class="text-lg leading-relaxed font-light text-vn-white/80 italic">
                "{{ currentProject.description }}"
              </p>
          </div>

          <div class="flex flex-col gap-8">
            <div class="grid grid-cols-2 gap-8 pt-6 border-t border-white/5">
              <div>
                <div class="text-[9px] font-bold tracking-[0.4em] text-vn-red uppercase mb-4">Statut</div>
                <div class="text-sm font-minimal text-vn-white/60 uppercase tracking-widest leading-loose">
                  {{ currentProject.status_type || 'NON DÉFINI' }}
                </div>
              </div>
              <div>
                <div class="text-[9px] font-bold tracking-[0.4em] text-vn-red uppercase mb-4">Technologies</div>
                <div class="text-sm font-minimal text-vn-white/60 uppercase tracking-widest leading-loose">
                  {{ currentProject.technologies || 'NON DÉFINIES' }}
                </div>
              </div>
            </div>

            <div class="pt-8 w-full">
              <a v-if="currentProject.link" :href="currentProject.link" target="_blank" class="group relative inline-block px-8 md:px-16 py-4 md:py-6 border border-vn-red/30 overflow-hidden text-center w-full sm:w-auto">
                <span class="absolute inset-0 w-0 bg-vn-red transition-all duration-500 ease-out group-hover:w-full"></span>
                <span class="relative text-[11px] tracking-[0.5em] group-hover:text-white transition-colors uppercase font-bold">
                  Lancer l'application →
                </span>
              </a>
              <div v-else class="text-[11px] tracking-[0.5em] text-vn-white/20 uppercase font-bold px-4 py-2 border border-white/5 inline-block">
                Lien confidentiel // Accès restreint
              </div>
            </div>
          </div>
        </div>

        <!-- Cover Image -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="relative group">
            <div class="absolute -inset-4 bg-vn-red/5 blur-2xl group-hover:bg-vn-red/10 transition-all duration-1000"></div>
            <div class="relative aspect-video overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl">
              <img v-if="currentProject.image_url" :src="currentProject.image_url" :alt="currentProject.title" class="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
              <div v-else class="w-full h-full flex items-center justify-center text-8xl font-display italic text-vn-white/5 select-none uppercase">
                 {{ currentProject.title.substring(0, 3) }}
              </div>
              
              <!-- Scanning effect -->
              <div class="absolute top-0 left-0 w-full h-[2px] bg-vn-red/40 animate-[scan_4s_linear_infinite] pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer navigation -->
      <div class="mt-20 md:mt-32 pt-12 md:pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.2em] md:tracking-[0.4em] text-vn-white/20 uppercase font-bold text-center md:text-left">
        <NuxtLink to="/projets" class="hover:text-vn-white transition-all cursor-pointer">← Retour aux archives</NuxtLink>
        <span class="animate-pulse">Hashimoto_System_Core_v4.4.2</span>
      </div>
    </main>

    <div v-else class="relative z-10 h-[60vh] flex flex-col items-center justify-center text-center px-6">
       <div class="text-vn-red text-9xl font-display italic opacity-10 mb-8 select-none">404</div>
       <h1 class="text-2xl font-display italic uppercase tracking-[0.3em] text-vn-white/60 mb-8">Data_Corrupted // Projet introuvable</h1>
       <NuxtLink to="/projets" class="px-8 py-3 border border-vn-white/20 text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-vn-white/10 transition-all">Retourner à l'index</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.vn-box {
  background: linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(5,5,5,0.98) 100%);
  border: 1px solid rgba(245, 245, 245, 0.05);
  @apply p-6 md:p-8 relative;
}

@keyframes scan {
  from { top: 0%; }
  to { top: 100%; }
}
</style>
