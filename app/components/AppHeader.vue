<template>
  <header class="fixed top-0 left-0 w-full z-50 p-4 md:p-6 flex justify-between items-center bg-vn-black/80 backdrop-blur-md border-b border-white/5">
    <div class="h-6 md:h-10">
      <NuxtLink to="/" class="hover:opacity-80 transition-opacity h-full block">
        <img src="/assets/img/logoEH.webp" alt="Edouard Hashimoto Logo" class="h-full w-auto object-contain brightness-0 invert" />
      </NuxtLink>
    </div>
    <nav class="flex gap-4 md:gap-8 uppercase tracking-[0.15em] md:tracking-[0.3em] text-[9px] md:text-[10px] font-bold">
      <NuxtLink to="/" class="nav-link">Accueil</NuxtLink>
      <NuxtLink to="/projets" class="nav-link">Projets</NuxtLink>
      <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.nav-link {
  @apply text-vn-white/60 hover:text-vn-red transition-all duration-300 relative py-1;
}

.nav-link::after {
  content: '';
  @apply absolute bottom-0 left-0 w-0 h-[1px] bg-vn-red transition-all duration-300;
}

.nav-link:hover::after {
  @apply w-full;
}
</style>
