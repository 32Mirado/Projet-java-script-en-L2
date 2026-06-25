 <template>
  <div class="max-w-5xl mx-auto px-6 py-10">
    <!-- Titre -->
    <motion.h2
      class="text-4xl md:text-5xl font-extrabold text-center mb-10 text-gradient drop-shadow-lg"
      v-motion="{
        initial: { opacity: 0, y: -20 },
        enter: { opacity: 1, y: 0, transition: { duration: 0.6 } }
      }"
    >
      Gestion des Clients
    </motion.h2>

    <!-- Barre de recherche -->
    <input
      v-model="searchTerm"
      placeholder="🔍 Rechercher un client..."
      class="input w-full mb-8 shadow-md"
    />

    <!-- Formulaire -->
    <form
      @submit.prevent="handleSubmit"
      class="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6 p-8 animate-fade-in border border-gray-100"
    >
      <input v-model="form.nomcli" placeholder="Nom" class="input" />
      <input v-model="form.prenomcli" placeholder="Prénom" class="input" />
      <input v-model="form.adressecli" placeholder="Adresse" class="input" />
      <input v-model="form.cincli" placeholder="CIN" class="input" />
      <input v-model="form.telephonecli" placeholder="Téléphone" class="input" />

      <div class="md:col-span-2 flex justify-between gap-4">
        <button
          type="submit"
          class="btn-primary flex-1"
        >
          {{ editMode ? '✅ Modifier' : '➕ Ajouter' }}
        </button>
        <button
          type="button"
          @click="resetForm"
          class="btn-secondary flex-1"
        >
          Annuler
        </button>
      </div>
    </form>

    <!-- Liste des clients -->
    <div class="mt-10 space-y-4">
      <motion.div
        v-for="cli in filteredClients"
        :key="cli.idcli"
        class="bg-gradient-to-r from-green-50 to-green-100 rounded-xl shadow-md hover:shadow-lg transition p-5 flex justify-between items-start gap-4 border border-green-200"
        v-motion="{
          initial: { opacity: 0, scale: 0.95 },
          enter: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
        }"
      >
        <div>
          <h3 class="text-lg font-semibold text-green-800">
            {{ cli.nomcli }} {{ cli.prenomcli }}
          </h3>
          <p class="text-sm text-gray-700">{{ cli.adressecli }}</p>
          <p class="text-sm text-gray-600">CIN: {{ cli.cincli }} | 📞 {{ cli.telephonecli }}</p>
        </div>
        <div class="flex gap-2">
          <button @click="chargerClient(cli)" class="btn-edit">
            ✏️ Modifier
          </button>
          <button @click="supprimerClient(cli.idcli)" class="btn-delete">
            🗑️ Supprimer
          </button>
        </div>
      </motion.div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useMotion } from '@vueuse/motion'
import axios from 'axios'

// Données
const clients = ref([])
const searchTerm = ref('')
const editMode = ref(false)
const currentId = ref(null)

const form = ref({
  nomcli: '',
  prenomcli: '',
  adressecli: '',
  cincli: '',
  telephonecli: ''
})

// API
const getClients = async () => {
  const res = await axios.get('http://localhost:3000/api/clients')
  clients.value = res.data
}

const filteredClients = computed(() => {
  const term = searchTerm.value.toLowerCase()
  return clients.value.filter(cli =>
    cli.nomcli.toLowerCase().includes(term) || cli.prenomcli.toLowerCase().includes(term)
  )
})

// Validation
const validateForm = () => {
  const { nomcli, prenomcli, adressecli, cincli, telephonecli } = form.value

  const regexNom = /^[A-Za-zÀ-ÿ\s]+$/
  const regexCIN = /^\d{12}$/
  const regexTel = /^(032|033|034|037|038)\d{7}$/

  if (!nomcli || !prenomcli || !adressecli || !cincli || !telephonecli) {
    alert('Veuillez remplir tous les champs.')
    return false
  }

  if (!regexNom.test(nomcli) || !regexNom.test(prenomcli)) {
    alert('Nom et prénom doivent contenir uniquement des lettres.')
    return false
  }

  if (!regexCIN.test(cincli)) {
    alert('Le CIN doit contenir exactement 12 chiffres.')
    return false
  }

  if (!regexTel.test(telephonecli)) {
    alert('Le numéro de téléphone est invalide.')
    return false
  }

  return true
}

// Formulaire
const handleSubmit = async () => {
  if (!validateForm()) return

  if (editMode.value) {
    await axios.put(`http://localhost:3000/api/clients/${currentId.value}`, form.value)
    editMode.value = false
  } else {
    await axios.post('http://localhost:3000/api/clients', form.value)
  }

  await getClients()
  resetForm()
}

const supprimerClient = async (id) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
    await axios.delete(`http://localhost:3000/api/clients/${id}`)
    await getClients()
  }
}

const chargerClient = (cli) => {
  form.value = { ...cli }
  currentId.value = cli.idcli
  editMode.value = true
}

const resetForm = () => {
  form.value = {
    nomcli: '',
    prenomcli: '',
    adressecli: '',
    cincli: '',
    telephonecli: ''
  }
  editMode.value = false
  currentId.value = null
}

onMounted(getClients)
</script>

<style scoped>
/* Dégradé pour le titre */
.text-gradient {
  background: linear-gradient(90deg, #16a34a, #059669, #14b8a6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Inputs */
.input {
  @apply border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 transition;
}

/* Boutons */
.btn-primary {
  @apply bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition;
}
.btn-secondary {
  @apply bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg shadow-md transition;
}
.btn-edit {
  @apply bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition;
}
.btn-delete {
  @apply bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition;
}

/* Animations */
.animate-fade-in {
  animation: fadeIn 0.6s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
