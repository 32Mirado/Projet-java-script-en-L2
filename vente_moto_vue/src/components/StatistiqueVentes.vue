<template>
  <div>
    <h2>Statistiques</h2>
    <canvas id="produitPlusVenduChart"></canvas>
    <canvas id="commandesParClientChart"></canvas>
    <canvas id="chiffreAffairesChart"></canvas>
    <canvas id="commandesParJourChart"></canvas>
  </div>
</template>

<script>
import { onMounted } from 'vue';
import Chart from 'chart.js/auto';
import axios from 'axios';

export default {
  setup() {
    onMounted(async () => {
      // Produit le plus vendu
      const produitRes = await axios.get('/api/statistiques/produit-plus-vendu');
      new Chart(document.getElementById('produitPlusVenduChart'), {
        type: 'bar',
        data: {
          labels: [produitRes.data.nompro],
          datasets: [{
            label: 'Quantité vendue',
            data: [produitRes.data.total_vendu],
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
          }],
        },
      });

      // Commandes par client
      const clientsRes = await axios.get('/api/statistiques/commandes-par-client');
      new Chart(document.getElementById('commandesParClientChart'), {
        type: 'bar',
        data: {
          labels: clientsRes.data.map(c => `${c.nomcli} ${c.prenomcli}`),
          datasets: [{
            label: 'Nombre de commandes',
            data: clientsRes.data.map(c => c.nombre_commandes),
            backgroundColor: 'rgba(153, 102, 255, 0.2)',
          }],
        },
      });

      // Chiffre d'affaires total
      const caRes = await axios.get('/api/statistiques/chiffre-affaires');
      new Chart(document.getElementById('chiffreAffairesChart'), {
        type: 'doughnut',
        data: {
          labels: ['Chiffre d\'affaires'],
          datasets: [{
            data: [caRes.data.chiffre_affaires],
            backgroundColor: ['rgba(255, 206, 86, 0.2)'],
          }],
        },
      });

      // Commandes par jour
      const joursRes = await axios.get('/api/statistiques/commandes-par-jour');
      new Chart(document.getElementById('commandesParJourChart'), {
        type: 'line',
        data: {
          labels: joursRes.data.map(j => j.date),
          datasets: [{
            label: 'Nombre de commandes',
            data: joursRes.data.map(j => j.nombre_commandes),
            fill: false,
            borderColor: 'rgba(54, 162, 235, 0.2)',
          }],
        },
      });
    });
  },
};
</script>
