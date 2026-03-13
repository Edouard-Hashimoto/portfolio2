<script setup>
definePageMeta({
  middleware: [
    function (to, from) {
      const auth = useCookie('portfolio_auth');
      if (!auth.value) {
        return navigateTo('/login');
      }
    }
  ]
});

const { data: projects, refresh } = await useFetch('/api/projects');

const showModal = ref(false);
const editingProject = ref(null);
const form = ref({
  title: '',
  description: '',
  image_url: '',
  link: '',
  technologies: '',
  status_type: ''
});

function openModal(project = null) {
  if (project) {
    editingProject.value = project;
    form.value = { 
      ...project,
      technologies: project.technologies || '',
      status_type: project.status_type || ''
    };
  } else {
    editingProject.value = null;
    form.value = { 
      title: '', 
      description: '', 
      image_url: '', 
      link: '',
      technologies: '',
      status_type: ''
    };
  }
  showModal.value = true;
}

async function saveProject() {
  const method = editingProject.value ? 'PUT' : 'POST';
  try {
    await $fetch('/api/projects', {
      method,
      body: form.value
    });
    showModal.value = false;
    refresh();
  } catch (err) {
    alert('Erreur lors de la sauvegarde');
  }
}

async function deleteProject(id) {
  if (confirm('Supprimer ce projet ?')) {
    try {
      await $fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
      refresh();
    } catch (err) {
      alert('Erreur lors de la suppression');
    }
  }
}

async function logout() {
  const auth = useCookie('portfolio_auth');
  auth.value = null;
  navigateTo('/login');
}
</script>

<template>
  <div class="min-h-screen bg-vn-black p-12 pt-32 relative text-vn-white font-minimal pb-32">
    <!-- Header Admin -->
    <div class="max-w-7xl mx-auto mb-16 flex justify-between items-end border-b border-vn-white/10 pb-8">
      <div>
        <h1 class="text-5xl font-display italic uppercase tracking-tighter text-vn-white flex items-center gap-4">
          Admin <span class="text-vn-red">Dashboard</span>
        </h1>
        <p class="text-[10px] tracking-[0.4em] text-vn-white/30 uppercase mt-2">Gestion des ressources archivées</p>
      </div>
      <div class="flex gap-4">
        <button @click="openModal()" class="px-8 py-3 bg-vn-red/10 border border-vn-red/30 text-[10px] tracking-[0.3em] font-bold uppercase hover:bg-vn-red transition-all duration-300">
          Nouveau Projet +
        </button>
        <button @click="logout" class="px-8 py-3 border border-vn-white/10 text-[10px] tracking-[0.3em] font-bold uppercase hover:bg-white hover:text-black transition-all duration-300">
          Quitter
        </button>
      </div>
    </div>

    <!-- Project List -->
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="project in projects" :key="project.id" class="vn-box group !bg-black/40 hover:border-vn-red/20">
        <div class="flex justify-between items-start mb-6">
          <div class="text-[9px] tracking-widest text-vn-red font-bold">ARC#0{{ project.id }}</div>
          <div class="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button @click="openModal(project)" class="text-[10px] uppercase font-bold text-vn-white/40 hover:text-white">Modifier</button>
            <button @click="deleteProject(project.id)" class="text-[10px] uppercase font-bold text-vn-red/60 hover:text-vn-red">Supprimer</button>
          </div>
        </div>
        
        <h3 class="text-xl font-display italic mb-3 tracking-wide truncate border-b border-white/5 pb-2">{{ project.title }}</h3>
        <p class="text-xs text-vn-white/40 line-clamp-3 leading-relaxed mb-6 h-12">{{ project.description }}</p>
        
        <div class="flex flex-col gap-2">
          <div class="text-[9px] tracking-[0.2em] font-light text-vn-white/20 italic truncate">
             TECH: {{ project.technologies || 'N/A' }}
          </div>
          <div class="text-[9px] tracking-[0.2em] font-light text-vn-white/20 italic truncate">
             STATUS: {{ project.status_type || 'N/A' }}
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Form -->
    <div v-if="showModal" class="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
      <div class="vn-box w-full max-w-4xl p-12 border border-vn-red/20 overflow-y-auto max-h-[90vh]">
        <div class="mb-12">
          <h2 class="text-3xl font-display italic uppercase tracking-tighter">
            {{ editingProject ? 'Modifier' : 'Ajouter' }} <span class="text-vn-red">Projet</span>
          </h2>
          <div class="w-20 h-1 bg-vn-red mt-4"></div>
        </div>

        <form @submit.prevent="saveProject" class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <div class="space-y-6">
            <div>
              <label class="block text-[9px] tracking-[0.3em] uppercase text-vn-white/40 mb-2 font-bold">Titre du projet</label>
              <input v-model="form.title" type="text" required class="w-full bg-transparent border-b border-vn-white/10 py-3 focus:outline-none focus:border-vn-red transition-all" />
            </div>
            <div>
              <label class="block text-[9px] tracking-[0.3em] uppercase text-vn-white/40 mb-2 font-bold">URL de l'image (WebP conseillé)</label>
              <input v-model="form.image_url" type="text" class="w-full bg-transparent border-b border-vn-white/10 py-3 focus:outline-none focus:border-vn-red transition-all" />
            </div>
            <div>
              <label class="block text-[9px] tracking-[0.3em] uppercase text-vn-white/40 mb-2 font-bold">Lien de l'application (URL)</label>
              <input v-model="form.link" type="text" class="w-full bg-transparent border-b border-vn-white/10 py-3 focus:outline-none focus:border-vn-red transition-all" />
            </div>
          </div>
          
          <div class="space-y-6">
            <div>
              <label class="block text-[9px] tracking-[0.3em] uppercase text-vn-white/40 mb-2 font-bold">Status (ex: En cours, Terminé)</label>
              <input v-model="form.status_type" type="text" placeholder="Production Ready / In Progress" class="w-full bg-transparent border-b border-vn-white/10 py-3 focus:outline-none focus:border-vn-red transition-all" />
            </div>
            <div>
              <label class="block text-[9px] tracking-[0.3em] uppercase text-vn-white/40 mb-2 font-bold">Technologies (séparées par des virgules)</label>
              <input v-model="form.technologies" type="text" placeholder="Vue, Nuxt, Tailwind..." class="w-full bg-transparent border-b border-vn-white/10 py-3 focus:outline-none focus:border-vn-red transition-all" />
            </div>
             <div>
              <label class="block text-[9px] tracking-[0.3em] uppercase text-vn-white/40 mb-2 font-bold">Description courte</label>
              <textarea v-model="form.description" required rows="3" class="w-full bg-vn-white/[0.02] border border-vn-white/10 p-4 focus:outline-none focus:border-vn-red transition-all resize-none text-sm"></textarea>
            </div>
          </div>

          <div class="md:col-span-2 pt-8 flex gap-4">
            <button type="submit" class="flex-grow py-4 bg-vn-red text-[10px] tracking-[0.4em] font-bold uppercase hover:bg-red-700 transition-colors">
              Synchroniser les données
            </button>
            <button type="button" @click="showModal = false" class="px-10 py-4 border border-vn-white/10 text-[10px] tracking-[0.4em] font-bold uppercase hover:bg-white/10 transition-colors">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vn-box {
  background: linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(5,5,5,0.98) 100%);
}
</style>
