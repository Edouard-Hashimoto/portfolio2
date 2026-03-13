<script setup>
const auth = useCookie('portfolio_auth');
</script>

<template>
  <footer class="p-12 border-t border-white/5 bg-black/90 backdrop-blur-md flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
    <div class="text-sm font-light text-vn-white/40 tracking-[0.2em]">
      © 2026 EDOUARD HASHIMOTO <span class="mx-2">|</span> TOUS DROITS RÉSERVÉS
    </div>
    <div class="flex gap-8 items-center">
      <div class="flex gap-8 text-[10px] tracking-[0.3em] uppercase opacity-60 hover:opacity-100 transition-opacity">
        <a href="#" class="hover:text-vn-red">GitHub</a>
        <a href="#" class="hover:text-vn-red">LinkedIn</a>
        <a href="#" class="hover:text-vn-red">Instagram</a>
      </div>
      <div class="h-4 w-[1px] bg-white/10 hidden md:block"></div>
      <NuxtLink v-if="!auth" to="/login" class="text-[10px] tracking-[0.3em] uppercase opacity-40 hover:opacity-100 hover:text-vn-red transition-all">
        Admin
      </NuxtLink>
      <NuxtLink v-else to="/admin" class="text-[10px] tracking-[0.3em] uppercase text-vn-red opacity-80 hover:opacity-100 transition-all font-bold">
        Dashboard
      </NuxtLink>
    </div>
  </footer>
</template>
