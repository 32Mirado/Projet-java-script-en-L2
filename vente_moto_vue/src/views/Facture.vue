<template>
  <div id="facture-print" class="max-w-2xl mx-auto bg-white shadow-md rounded p-6 mt-8">
    <h2 class="text-2xl font-bold mb-4 text-center text-blue-700">Facture</h2>
    

    <div v-if="facture" class="text-lg space-y-4">
      <p><strong>ID Commande :</strong> {{ facture.idcom }}</p>
      <p><strong>Nom Client :</strong> {{ facture.nomcli }} {{ facture.prenomcli }}</p>
      <p><strong>Date :</strong> {{ formatDate(facture.datecom) }}</p>

      <table class="w-full mt-4 border-collapse border border-gray-300">
        <thead>
          <tr class="bg-gray-100">
            <th class="border border-gray-300 px-3 py-2 text-left">Produit</th>
            <th class="border border-gray-300 px-3 py-2 text-right">Quantité</th>
            <th class="border border-gray-300 px-3 py-2 text-right">Prix Unitaire</th>
            <th class="border border-gray-300 px-3 py-2 text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(prod, index) in facture.produits" :key="index">
            <td class="border border-gray-300 px-3 py-2">{{ prod.nompro }}</td>
            <td class="border border-gray-300 px-3 py-2 text-right">{{ prod.quantitecom }}</td>
            <td class="border border-gray-300 px-3 py-2 text-right">{{ prod.prix.toLocaleString() }} Ar</td>
            <td class="border border-gray-300 px-3 py-2 text-right">{{ prod.total.toLocaleString() }} Ar</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" class="border border-gray-300 px-3 py-2 font-bold text-right">Total Général</td>
            <td class="border border-gray-300 px-3 py-2 font-bold text-right">{{ facture.totalGeneral.toLocaleString() }} Ar</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div v-else class="text-center text-gray-500 mt-8">Chargement de la facture...</div>

    <div class="mt-6 text-center no-print">
     <button
  :disabled="!facture"
  @click="imprimer"
  class="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded disabled:opacity-50"
>
  Imprimer
</button>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const facture = ref(null)

const getFacture = async () => {
  try {
    const res = await axios.get(`http://localhost:3000/api/facture/${route.params.idcom}`)
    facture.value = res.data
  } catch (err) {
    console.error("Erreur lors du chargement de la facture :", err)
  }
}

const imprimer = () => {
  if (!facture.value) {
    alert("Tsy mbola vita ny chargement ny facture.");
    return;
  }
  window.print()
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric', month: 'long', day: 'numeric'
  })
}

onMounted(getFacture)
</script>

<style scoped>
@media print {
  /* Afenina tanteraka ny zavatra hafa rehetra */
  body * {
    visibility: hidden;
  }

  /* Aseho ny atiny ao anaty facture-print fotsiny */
  #facture-print, #facture-print * {
    visibility: visible;
  }

  #facture-print {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    background: white;
    padding: 20px;
  }

  .no-print {
    display: none !important;
  }
}
</style>
