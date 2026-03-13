<script setup>
const username = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

async function handleLogin() {
  loading.value = true;
  error.value = '';
  try {
    const res = await $fetch('/api/auth/login', {
      method: 'POST',
      body: { username: username.value, password: password.value }
    });
    if (res.success) {
      navigateTo('/admin');
    }
  } catch (err) {
    error.value = 'Identifiants incorrects';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-vn-black">
    <!-- Simple Background Pattern -->
    <div class="absolute inset-0 opacity-[0.05] pointer-events-none" 
         style="background-image: linear-gradient(#f5f5f5 1px, transparent 1px), linear-gradient(90deg, #f5f5f5 1px, transparent 1px); background-size: 100px 100px;">
    </div>
    <div class="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-vn-red/10 rounded-full blur-[100px]"></div>

    <div class="vn-box w-full max-max-md p-12 relative z-10 border border-vn-white/10 bg-black/60 backdrop-blur-xl">
      <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-vn-red text-white text-[10px] px-6 py-1 tracking-[0.5em] font-bold uppercase">
        Authentication
      </div>

      <div class="mb-12 text-center">
        <h1 class="text-4xl font-display italic uppercase tracking-tighter mb-2 text-vn-white">
          Admin <span class="text-vn-red">//</span> Login
        </h1>
        <p class="text-[10px] tracking-[0.3em] text-vn-white/30 uppercase italic font-light">System Entry Required</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-8">
        <div>
          <label class="block text-[10px] tracking-[0.4em] uppercase text-vn-white/40 mb-3 font-bold">Identifiant</label>
          <input v-model="username" type="text" required 
                 class="w-full bg-transparent border-b border-vn-white/10 p-4 font-light text-vn-white focus:outline-none focus:border-vn-red transition-colors placeholder:text-vn-white/5"
                 placeholder="ID_USER_####" />
        </div>

        <div>
          <label class="block text-[10px] tracking-[0.4em] uppercase text-vn-white/40 mb-3 font-bold">Mot de passe</label>
          <input v-model="password" type="password" required 
                 class="w-full bg-transparent border-b border-vn-white/10 p-4 font-light text-vn-white focus:outline-none focus:border-vn-red transition-colors placeholder:text-vn-white/5"
                 placeholder="PW_SECURE_####" />
        </div>

        <p v-if="error" class="text-vn-red text-xs tracking-widest font-mono">{{ error }}</p>

        <button type="submit" :disabled="loading"
                class="w-full bg-transparent border border-vn-white/10 py-5 group relative overflow-hidden transition-all duration-500 hover:border-vn-red">
          <span class="absolute inset-0 w-0 bg-vn-red/80 transition-all duration-500 ease-out group-hover:w-full"></span>
          <span class="relative text-[10px] tracking-[0.8em] font-bold uppercase group-hover:text-white transition-colors">
            {{ loading ? 'Chargement...' : 'Se connecter' }}
          </span>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.vn-box {
  background: linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(5,5,5,0.98) 100%);
}
</style>
