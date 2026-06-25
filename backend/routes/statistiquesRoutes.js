const express = require('express');
const router = express.Router();
 
const statistiquesController = require('../controllers/statistiqueController');

router.get('/ventes-par-mois', statistiquesController.getVentesParMois);
// routes/statistiques.js
router.get('/produit-plus-vendu', (req, res) => {
    const sql = `SELECT produit.nompro, SUM(commande.quantitecom) AS total_vendu
FROM commande
JOIN produit ON commande.idpro = produit.idpro
GROUP BY commande.idpro
ORDER BY total_vendu DESC
LIMIT 1;
`; // Insérer la requête SQL ci-dessus
    db.query(sql, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json(result[0]);
    });
  });
  router.get('/commandes-par-client', (req, res) => {
    const sql = `SELECT client.nomcli, client.prenomcli, COUNT(commande.idcom) AS nombre_commandes
FROM commande
JOIN client ON commande.idcli = client.idcli
GROUP BY commande.idcli
ORDER BY nombre_commandes DESC;
`; // Insérer la requête SQL ci-dessus
    db.query(sql, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });
  router.get('/chiffre-affaires', (req, res) => {
    const sql = `SELECT SUM(commande.quantitecom * produit.prixpro) AS chiffre_affaires
FROM commande
JOIN produit ON commande.idpro = produit.idpro;
`; // Insérer la requête SQL ci-dessus
    db.query(sql, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json(result[0]);
    });
  });
  router.get('/commandes-par-jour', (req, res) => {
    const sql = `SELECT DATE(commande.datecom) AS date, COUNT(*) AS nombre_commandes
FROM commande
GROUP BY DATE(commande.datecom)
ORDER BY date;
`; // Insérer la requête SQL ci-dessus
    db.query(sql, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });
  
  
module.exports = router;
