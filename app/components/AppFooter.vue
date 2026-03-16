<script setup>
const auth = useCookie('portfolio_auth');
</script>

<template>
  <footer class="p-8 md:p-12 border-t border-white/5 bg-black/90 backdrop-blur-md flex flex-col md:flex-row justify-between items-center gap-8 md:gap-6 relative z-10">
    <div class="text-xs md:text-sm font-light text-vn-white/40 tracking-[0.1em] md:tracking-[0.2em] text-center md:text-left">
      © 2026 EDOUARD HASHIMOTO <span class="mx-2 hidden md:inline">|</span><br class="md:hidden" /> TOUS DROITS RÉSERVÉS
    </div>
    <div class="flex flex-col md:flex-row gap-6 md:gap-8 items-center w-full md:w-auto">
      <div class="flex gap-4 md:gap-8 text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] uppercase opacity-60 hover:opacity-100 transition-opacity flex-wrap justify-center">
        <a href="https://github.com/Edouard-Hashimoto" class="hover:text-vn-red">GitHub</a>
        <a href="https://www.linkedin.com/in/edouard-hashimoto-b9073929a" class="hover:text-vn-red">LinkedIn</a>
      </div>
      <div class="h-[1px] w-12 md:h-4 md:w-[1px] bg-white/10 block my-2 md:my-0"></div>
      <NuxtLink v-if="!auth" to="/login" class="text-[9px] md:text-[10px] tracking-[0.3em] uppercase opacity-40 hover:opacity-100 hover:text-vn-red transition-all">
        Admin
      </NuxtLink>
      <NuxtLink v-else to="/admin" class="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-vn-red opacity-80 hover:opacity-100 transition-all font-bold">
        Dashboard
      </NuxtLink>
    </div>
  </footer>
</template>
