<template>
  <div class="p-6 max-w-4xl mx-auto animate-fade-in">
    <h2 class="text-3xl font-bold text-center mb-8 text-green-700">Gestion des Fournisseurs</h2>

    <div class="mb-6">
      <input
        v-model="search"
        placeholder="🔍 Rechercher un fournisseur par nom..."
        class="input w-full focus:ring-2 focus:ring-green-400 transition"
      />
    </div>

    <form
      @submit.prevent="handleSubmit"
      class="bg-white p-6 rounded-xl shadow-md border border-green-200 grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Nom</label>
        <input v-model="form.nomfrs" placeholder="Nom" class="input" />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
        <input v-model="form.telephonefrs" placeholder="Téléphone" class="input" />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input v-model="form.emailfrs" placeholder="Email" class="input" />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
        <input v-model="form.adressefrs" placeholder="Adresse" class="input" />
      </div>

      <div class="col-span-1 md:col-span-2 flex justify-end gap-4 mt-2">
        <button
          type="submit"
          class="bg-green-600 text-white px-5 py-2 rounded shadow hover:bg-green-700 transition-all duration-300"
        >
          {{ editMode ? '💾 Modifier' : '➕ Ajouter' }}
        </button>
        <button
          type="button"
          @click="resetForm"
          class="bg-gray-500 text-white px-5 py-2 rounded shadow hover:bg-gray-600 transition-all duration-300"
        >
          ❌ Annuler
        </button>
      </div>
    </form>

    <ul class="mt-10 space-y-6">
      <transition-group name="fade" tag="div">
        <li
          v-for="f in filteredFournisseurs"
          :key="f.idfrs"
          class="p-5 bg-gray-50 rounded-xl shadow-sm border border-gray-200 hover:border-green-400 transition-all duration-300 flex justify-between items-start"
        >
          <div>
            <p class="text-lg font-semibold text-green-700">{{ f.nomfrs }}</p>
            <p class="text-sm text-gray-700">📞 {{ f.telephonefrs }}</p>
            <p class="text-sm text-gray-700">✉️ {{ f.emailfrs }}</p>
            <p class="text-sm text-gray-700">📍 {{ f.adressefrs }}</p>
          </div>
          <div class="flex flex-col gap-2">
            <button
              @click="chargerFournisseur(f)"
              class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded shadow transition duration-300"
            >
              ✏️ Modifier
            </button>
            <button
              @click="supprimerFournisseur(f.idfrs)"
              class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow transition duration-300"
            >
              🗑️ Supprimer
            </button>
          </div>
        </li>
      </transition-group>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const fournisseurs = ref([])
const search = ref('')
const form = ref({
  nomfrs: '',
  telephonefrs: '',
  emailfrs: '',
  adressefrs: ''
})
const editMode = ref(false)
const currentId = ref(null)

const getFournisseurs = async () => {
  const res = await axios.get('http://localhost:3000/api/fournisseurs')
  fournisseurs.value = res.data
}

const filteredFournisseurs = computed(() =>
  fournisseurs.value.filter(f =>
    f.nomfrs.toLowerCase().includes(search.value.toLowerCase())
  )
)

const validateForm = () => {
  const { nomfrs, telephonefrs, emailfrs, adressefrs } = form.value

  const regexNom = /^[a-zA-ZÀ-ÿ\s]+$/
  const regexTel = /^(032|033|034|037|038)\d{7}$/
  const regexEmail = /^[a-z]+@[a-z]+\.com$/

  if (!nomfrs || !telephonefrs || !emailfrs || !adressefrs) {
    alert('Veuillez remplir tous les champs.')
    return false
  }

  if (!regexNom.test(nomfrs)) {
    alert('Le nom ne doit contenir que des lettres.')
    return false
  }

  if (!regexTel.test(telephonefrs)) {
    alert('Numéro invalide. Ex : 0341234567')
    return false
  }

  if (!regexEmail.test(emailfrs) || !emailfrs.endsWith('@gmail.com')) {
    alert('Email invalide (doit se terminer par @gmail.com et être en minuscules).')
    return false
  }

  return true
}

const handleSubmit = async () => {
  if (!validateForm()) return

  if (editMode.value) {
    await axios.put(`http://localhost:3000/api/fournisseurs/${currentId.value}`, form.value)
    editMode.value = false
  } else {
    await axios.post('http://localhost:3000/api/fournisseurs', form.value)
  }

  await getFournisseurs()
  resetForm()
}

const supprimerFournisseur = async (id) => {
  await axios.delete(`http://localhost:3000/api/fournisseurs/${id}`)
  await getFournisseurs()
}

const chargerFournisseur = (f) => {
  form.value = { ...f }
  currentId.value = f.idfrs
  editMode.value = true
}

const resetForm = () => {
  form.value = {
    nomfrs: '',
    telephonefrs: '',
    emailfrs: '',
    adressefrs: ''
  }
  editMode.value = false
  currentId.value = null
}

onMounted(getFournisseurs)
</script>

<style scoped>
.input {
  display: block; /* ✅ Tena zava-dehibe ity */
  padding: 0.6rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 0.5rem;
  width: 350px; /* ✅ Apetraka araka ny itiavanao azy */
  transition: border-color 0.3s ease;
}

.input:focus {
  border-color: #10b981; /* Tailwind green-500 */
  outline: none;
}

.fade-enter-active, .fade-leave-active {
  transition: all 0.4s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}
</style>
