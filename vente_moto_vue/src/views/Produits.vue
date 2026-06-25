<template>
  <div class="p-8 max-w-4xl mx-auto animate-fade-in">
    <h2 class="text-4xl font-extrabold text-center mb-8 text-blue-700 drop-shadow-md">
      Gestion des Produits
    </h2>

    <!-- Recherche -->
    <input
      v-model="recherche"
      placeholder="🔍 Rechercher un produit..."
      class="w-full p-3 border-2 border-blue-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
    />

    <!-- Formulaire -->
    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow-lg animate-slide-up">
      <input v-model="form.idpro" placeholder="ID Produit" class="input" />
      <input v-model="form.nompro" placeholder="Nom" class="input" />
      <input v-model="form.description" placeholder="Description" class="input" />
      <input v-model="form.prix" placeholder="Prix" class="input" />
      <input
        v-model.number="form.quantitestock"
        type="number"
        min="1"
        placeholder="Quantité en stock"
        class="input"
      />

      <div class="md:col-span-2 flex justify-between items-center">
        <button type="submit" class="btn-primary">
          {{ editMode ? '✏️ Modifier' : '➕ Ajouter' }}
        </button>
        <button type="button" @click="resetForm" class="btn-secondary">
          ❌ Annuler
        </button>
      </div>
    </form>

    <!-- Liste des produits -->
    <ul class="mt-10 space-y-4">
      <transition-group name="fade" tag="div">
        <li
          v-for="p in produitsFiltres"
          :key="p.idpro"
          class="p-4 bg-gradient-to-r from-white to-blue-50 rounded-lg shadow flex justify-between items-center hover:shadow-xl transition duration-300"
        >
          <div>
            <strong class="text-lg text-blue-800">{{ p.nompro }}</strong>
            <p class="text-sm text-gray-600">{{ p.description }}</p>
            <p class="mt-1 text-sm text-gray-700">
              💰 {{ p.prix }} Ar &nbsp; | &nbsp; 📦 Stock : {{ p.quantitestock }}
            </p>
          </div>
          <div class="flex gap-2">
            <button @click="chargerProduit(p)" class="btn-edit">Modifier</button>
            <button @click="supprimerProduit(p.idpro)" class="btn-delete">Supprimer</button>
          </div>
        </li>
      </transition-group>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const produits = ref([])
const recherche = ref('')
const form = ref({
  idpro: '',
  nompro: '',
  description: '',
  prix: '',
  quantitestock: ''
})
const editMode = ref(false)
const currentId = ref(null)

const getProduits = async () => {
  const res = await axios.get('http://localhost:3000/api/produits')
  produits.value = res.data
}

const produitsFiltres = computed(() => {
  const terme = recherche.value.toLowerCase()
  return produits.value.filter(
    (p) =>
      p.nompro.toLowerCase().includes(terme) ||
      p.description.toLowerCase().includes(terme)
  )
})

const validateForm = () => {
  const { idpro, nompro, description, prix, quantitestock } = form.value

  if (!idpro || !nompro || !description || !prix || quantitestock === '') {
    alert('Veuillez remplir tous les champs.')
    return false
  }

  if (!/^\d+(\.\d{1,2})?$/.test(prix)) {
    alert('Le prix doit être un nombre valide.')
    return false
  }

  if (quantitestock < 1) {
    alert('La quantité en stock doit être au moins 1.')
    return false
  }

  return true
}

const handleSubmit = async () => {
  if (!validateForm()) return

  if (editMode.value) {
    await axios.put(`http://localhost:3000/api/produits/${currentId.value}`, form.value)
    editMode.value = false
  } else {
    await axios.post('http://localhost:3000/api/produits', form.value)
  }

  await getProduits()
  resetForm()
}

const supprimerProduit = async (idpro) => {
  await axios.delete(`http://localhost:3000/api/produits/${idpro}`)
  await getProduits()
}

const chargerProduit = (p) => {
  form.value = { ...p }
  currentId.value = p.idpro
  editMode.value = true
}

const resetForm = () => {
  form.value = {
    idpro: '',
    nompro: '',
    description: '',
    prix: '',
    quantitestock: ''
  }
  editMode.value = false
  currentId.value = null
}

onMounted(getProduits)
</script>

<style scoped>
.input {
  @apply p-3 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300;
}

.btn-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-md transition duration-300;
}

.btn-secondary {
  @apply bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-md transition duration-300;
}

.btn-edit {
  @apply bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded-md transition duration-300;
}

.btn-delete {
  @apply bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md transition duration-300;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fade-in 0.8s ease-in-out;
}

@keyframes slide-up {
  0% {
    transform: translateY(40px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}
.animate-slide-up {
  animation: slide-up 0.7s ease-out;
}
</style>
