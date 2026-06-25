import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Clients from '../views/Clients.vue'
import Produits from '../views/Produits.vue'
import Fournisseurs from '../views/Fournisseurs.vue'
import Commandes from '../views/Commandes.vue'


const routes = [
  { path: '/', component: Home },
  { path: '/clients', component: Clients },
  { path: '/produits', component: Produits },
  { path: '/fournisseurs', component: Fournisseurs },
  { path: '/commandes', component: Commandes },
  {
    path: '/facture/:idcom',
    name: 'Facture',
    component: () => import('../views/Facture.vue')
  }
  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
