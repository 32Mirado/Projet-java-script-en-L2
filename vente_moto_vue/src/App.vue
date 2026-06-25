<template>
  <div id="app">
    <header class="header">
      <h1>Vente Moto</h1>
      
      <nav>
        <router-link to="/" class="nav-link" exact-active-class="active">Accueil</router-link>
        <router-link to="/clients" class="nav-link" active-class="active">Clients</router-link>
        <router-link to="/produits" class="nav-link" active-class="active">Produits</router-link>
        <router-link to="/commandes" class="nav-link" active-class="active">Commandes</router-link>
        <router-link to="/fournisseurs" class="nav-link" active-class="active">Fournisseurs</router-link>
      </nav>
    </header>
    
    <main class="main-content">
      <router-view />
    </main>

    <footer class="footer">
      &copy; 2025 Vente Moto - Tous droits réservés
    </footer>
  </div>
  
</template>

<script setup>
// Tsy misy import intsony fa ny router dia efa nampidirina ao main.js
</script>

<style scoped>
/* Design madio sy maoderina */
#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background-color: #004d99;
  color: white;
  padding: 15px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}

.header h1 {
  margin: 0;
  font-weight: 700;
  font-size: 1.8rem;
}

nav {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.nav-link:hover {
  background-color: #0073e6;
}

.active {
  background-color: #0099ff;
}

.main-content {
  flex: 1;
  padding: 20px 30px;
  background-color: #f5f7fa;
}

.footer {
  text-align: center;
  padding: 15px;
  background-color: #004d99;
  color: white;
  font-size: 0.9rem;
}
</style>
