<script setup>
const email = "ed1015france@gmail.com"
const phone = "0642559667"
</script>

<template>
  <div class="relative bg-vn-black min-h-screen pt-28 md:pt-32 pb-24 md:pb-40">
    <!-- SVG BACKGROUND -->
    <div class="fixed inset-0 z-0 select-none overflow-hidden opacity-30 pointer-events-none">
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="contactGlow" cx="10%" cy="10%" r="50%" fx="10%" fy="10%">
            <stop offset="0%" stop-color="#ff0000" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#0a0a0a" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="#0a0a0a" />
        <circle cx="10%" cy="10%" r="1000" fill="url(#contactGlow)" />
        
        <path d="M0 400 L 1920 400" stroke="white" stroke-width="1" opacity="0.05" />
        <path d="M1500 0 L 1500 1080" stroke="white" stroke-width="1" opacity="0.05" />
      </svg>
    </div>

    <main class="relative z-10 px-6 sm:px-10 md:px-24 max-w-7xl mx-auto">
      <div class="mb-16 md:mb-24 flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-vn-white/10 pb-8 md:pb-12">
        <div>
          <div class="text-vn-red font-mono tracking-[0.4em] text-[10px] uppercase mb-4 animate-pulse">
            [ COMMS_CHANNEL // ESTABLISHED ]
          </div>
          <h1 class="text-5xl sm:text-6xl md:text-8xl font-display italic uppercase tracking-tighter text-vn-white leading-none">
            CONTACT <span class="text-vn-red">//</span> <span class="text-vn-white opacity-40">ME</span>
          </h1>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <!-- Profile Image Area -->
        <div class="relative group">
          <div class="absolute -inset-4 bg-vn-red/5 blur-2xl group-hover:bg-vn-red/10 transition-all duration-1000"></div>
          <div class="relative aspect-[3/4] md:aspect-square overflow-hidden border border-white/10 bg-zinc-950">
             <img src="/edouardH.jpg" alt="Edouard Hashimoto" class="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
             
             <!-- Corner Accents -->
             <div class="absolute top-0 right-0 w-12 h-12 border-t border-r border-vn-red/40 translate-x-1 -translate-y-1"></div>
             <div class="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-vn-red/40 -translate-x-1 translate-y-1"></div>
          </div>
          
          <div class="absolute -bottom-6 -right-6 vn-box px-8 py-4 !bg-black hidden md:block border border-white/5 shadow-2xl">
             <div class="text-sm font-display italic uppercase text-vn-white/80">Edouard Hashimoto</div>
          </div>
        </div>

        <!-- Contact Info -->
        <div class="flex flex-col gap-12">
          <div class="vn-box group hover:border-vn-red/30 transition-all duration-500">
             <div class="absolute -top-3 left-6 bg-vn-red text-[10px] px-3 py-1 font-bold tracking-[0.2em] text-white uppercase">
                Email
              </div>
              <a :href="`mailto:${email}`" class="text-xl sm:text-2xl md:text-3xl font-display italic tracking-wider text-vn-white group-hover:text-vn-red transition-colors block py-2 break-all">
                {{ email }}
              </a>
          </div>

          <div class="vn-box group hover:border-vn-red/30 transition-all duration-500">
             <div class="absolute -top-3 left-6 bg-vn-red text-[10px] px-3 py-1 font-bold tracking-[0.2em] text-white uppercase">
                Téléphone
              </div>
              <a :href="`tel:${phone}`" class="text-2xl sm:text-3xl md:text-4xl font-display italic tracking-wider text-vn-white group-hover:text-vn-red transition-colors block py-2 break-all">
                {{ phone }}
              </a>
          </div>

          <div class="grid grid-cols-2 gap-8 pt-8">
             <div class="flex flex-col gap-2">
                <span class="text-[9px] tracking-[0.4em] text-vn-white/20 uppercase font-bold">Localisation</span>
                <span class="text-xs tracking-widest text-vn-white/60">FRANCE, Bourgogne-Franche-Comté</span>
             </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.vn-box {
  background: linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(5,5,5,0.98) 100%);
  border: 1px solid rgba(245, 245, 245, 0.05);
  @apply p-6 md:p-10 relative backdrop-blur-md;
}
</style>
