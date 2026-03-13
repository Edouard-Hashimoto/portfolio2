<template>
  <div class="min-h-screen bg-vn-black text-vn-white selection:bg-vn-red flex flex-col overflow-x-hidden">
    <AppHeader />
    
    <div class="flex-grow">
      <NuxtPage />
    </div>

    <AppFooter v-if="!$route.path.startsWith('/admin')" />

    <!-- Global Background Static Effect Overlay -->
    <div class="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Share+Tech+Mono&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-vn-black text-vn-white font-minimal selection:bg-vn-red selection:text-white;
    overflow-x: hidden;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
  }
}

@layer components {
  .vn-box {
    @apply p-6 relative transition-all duration-300;
    background: linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(5,5,5,0.98) 100%);
    border: 1px solid rgba(245, 245, 245, 0.05);
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  }
  
  .vn-box::before {
    content: '';
    @apply absolute top-0 left-0 w-1 h-0 bg-vn-red transition-all duration-300;
  }
  
  .vn-box:hover::before {
    @apply h-full;
  }

  .nav-link {
    @apply relative transition-colors duration-300 hover:text-vn-red py-2 overflow-hidden text-vn-white/60;
  }
  
  .nav-link::after {
    content: '';
    @apply absolute bottom-0 left-0 w-0 h-[1px] bg-vn-red transition-all duration-300;
  }
  
  .nav-link:hover::after {
    @apply w-full;
  }
}

/* Custom Scrollbar Global */
::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  @apply bg-vn-black;
}

::-webkit-scrollbar-thumb {
  @apply bg-vn-red/50 hover:bg-vn-red;
}
</style>
