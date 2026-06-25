// backend/app.js

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// Tokony mifanaraka amin'ny structure : ao @ backend/routes/
const clientRoutes = require('./routes/clientRoutes');
const commandeRoutes = require('./routes/commandeRoutes');
const fournisseurRoutes = require('./routes/fournisseurRoutes');
const produitRoutes = require('./routes/produitRoutes');
const factureRoutes = require('./routes/factureRoutes');
//const statistiquesRoutes = require('./routes/statistiquesRoutes');



const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/clients', clientRoutes);
app.use('/api/produits', produitRoutes);
app.use('/api/fournisseurs', fournisseurRoutes);
app.use('/api/commandes', commandeRoutes);
app.use('/api/facture', factureRoutes);
//app.use('/api/statistiques', statistiques.routes);
// Serveur mihaino
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend démarré sur http://localhost:${PORT}`);
});
