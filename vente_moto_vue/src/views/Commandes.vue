<template>
  <div class="p-8 max-w-5xl mx-auto animate-fadeIn">
    <h2 class="text-4xl font-bold mb-8 text-center text-indigo-700 tracking-wide">📦 Gestion des Commandes</h2>

    <!-- Recherche -->
    <div class="mb-6">
      <input
        v-model="recherche"
        placeholder="🔍 Rechercher commande par ID"
        class="w-full p-3 border-2 border-indigo-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
      />
    </div>

    <!-- Formulaire -->
    <form
      @submit.prevent="handleSubmit"
      class="grid grid-cols-1 md:grid-cols-2 gap-5 bg-white p-8 rounded-xl shadow-lg border border-indigo-200 animate-slideIn"
    >
      <select v-model="form.idcli" class="input-field">
        <option disabled value="">👤 Sélectionner Client</option>
        <option v-for="c in clients" :key="c.idcli" :value="c.idcli">
          {{ c.idcli }} - {{ c.nomcli }} {{ c.prenomcli }}
        </option>
      </select>

      <select v-model="form.idpro" class="input-field">
        <option disabled value="">📦 Sélectionner Produit</option>
        <option v-for="p in produits" :key="p.idpro" :value="p.idpro">
          {{ p.idpro }} - {{ p.nompro }}
        </option>
      </select>

      <input v-model="form.quantitecom" type="number" min="1" placeholder="🔢 Quantité" class="input-field" />
      <input v-model="form.datecom" type="date" class="input-field" />

      <div class="col-span-1 md:col-span-2 flex justify-end gap-4 mt-4">
        <button
          type="submit"
          class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all"
        >
          {{ editMode ? '✏️ Modifier' : '➕ Ajouter' }} Commande
        </button>
        <button
          @click="resetForm"
          type="button"
          class="bg-gray-400 hover:bg-gray-500 text-white py-2 px-6 rounded-lg transition-all"
        >
          ❌ Annuler
        </button>
      </div>
    </form>

    <!-- Liste des commandes -->
    <div class="mt-10 space-y-6">
      <div
        v-for="c in commandesFiltres"
        :key="c.idcom"
        class="bg-gradient-to-r from-gray-100 to-gray-50 border border-indigo-100 p-5 rounded-lg shadow-md hover:shadow-lg transition-all flex justify-between items-center animate-fadeSlide"
      >
        <div>
          <p><strong>🆔 ID Commande:</strong> {{ c.idcom }}</p>
          <p><strong>👤 ID Client:</strong> {{ c.idcli }}</p>
          <p><strong>📦 ID Produit:</strong> {{ c.idpro }}</p>
          <p><strong>🔢 Quantité:</strong> {{ c.quantitecom }}</p>
          <p><strong>📅 Date:</strong> {{ c.datecom }}</p>
        </div>
        <div class="flex flex-col md:flex-row gap-2 mt-3 md:mt-0">
          <button @click="chargerCommande(c)" class="btn-action bg-yellow-500 hover:bg-yellow-600">✏️ Modifier</button>
          <button @click="supprimerCommande(c.idcom)" class="btn-action bg-red-500 hover:bg-red-600">🗑️ Supprimer</button>
          <button
            @click="router.push({ name: 'Facture', params: { idcom: c.idcom } })"
            class="btn-action bg-indigo-600 hover:bg-indigo-700"
          >
            🧾 Facture
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

const commandes = ref([])
const clients = ref([])
const produits = ref([])
const recherche = ref('')
const editMode = ref(false)
const currentId = ref(null)

const form = ref({
  idcli: '',
  idpro: '',
  quantitecom: '',
  datecom: ''
})

const getCommandes = async () => {
  const res = await axios.get('http://localhost:3000/api/commandes')
  commandes.value = res.data
}

const getClients = async () => {
  const res = await axios.get('http://localhost:3000/api/clients')
  clients.value = res.data
}

const getProduits = async () => {
  const res = await axios.get('http://localhost:3000/api/produits')
  produits.value = res.data
}

const commandesFiltres = computed(() => {
  return commandes.value.filter(c =>
    String(c.idcom).includes(recherche.value)
  )
})

const handleSubmit = async () => {
  if (!form.value.idcli || !form.value.idpro || !form.value.quantitecom || !form.value.datecom) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  try {
    if (editMode.value) {
      await axios.put(`http://localhost:3000/api/commandes/${currentId.value}`, form.value);
      alert("Commande modifiée.");
    } else {
      const res = await axios.post('http://localhost:3000/api/commandes', form.value);
      const newCommande = res.data;
      alert("Commande ajoutée.");
      router.push({ name: 'Facture', params: { idcom: newCommande.idcom } });
    }

    await getCommandes();
    resetForm();
  } catch (err) {
    console.error("Erreur :", err);
    alert("Erreur lors de la soumission.");
  }
};

const supprimerCommande = async (idcom) => {
  await axios.delete(`http://localhost:3000/api/commandes/${idcom}`)
  await getCommandes()
}

const chargerCommande = (c) => {
  form.value = {
    idcli: c.idcli,
    idpro: c.idpro,
    quantitecom: c.quantitecom,
    datecom: c.datecom
  }
  currentId.value = c.idcom
  editMode.value = true
}

const resetForm = () => {
  form.value = {
    idcli: '',
    idpro: '',
    quantitecom: '',
    datecom: ''
  }
  editMode.value = false
  currentId.value = null
}

onMounted(() => {
  getCommandes()
  getClients()
  getProduits()
})
</script>

<style scoped>
.input-field {
  padding: 0.75rem;
  border: 2px solidrgb(18, 229, 67);
  border-radius: 0.5rem;
  background-color: #f8fafc;
  transition: all 0.3s ease;
}
.input-field:focus {
  border-color: #6366f1;
  outline: none;
  background-color: #fff;
}

.btn-action {
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  font-weight: 500;
  transition: all 0.3s ease;
  text-align: center;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeSlide {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.8s ease-out forwards;
}
.animate-slideIn {
  animation: slideIn 0.5s ease-out forwards;
}
.animate-fadeSlide {
  animation: fadeSlide 0.4s ease-in-out forwards;
}
</style>
