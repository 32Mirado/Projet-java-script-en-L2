const Commande = require('../models/commandeModel');

exports.getAll = (req, res) => {
  Commande.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  Commande.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length) return res.status(404).json({ error: "Commande introuvable" });
    res.json(results[0]);
  });
};

exports.create = (req, res) => {
  Commande.create(req.body, (err, result) => {
    if (err) {
      if (err.message === "Stock insuffisant") {
        return res.status(400).json({ error: "Stock insuffisant" });
      }
      if (err.message === "Produit introuvable") {
        return res.status(404).json({ error: "Produit introuvable" });
      }
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      message: "Commande enregistrée avec succès",
      idcom: result.idcom
    });
  });
};

exports.update = (req, res) => {
  Commande.update(req.params.id, req.body, (err, result) => {
    if (err) {
      if (err.message === "Stock insuffisant") {
        return res.status(400).json({ error: "Stock insuffisant" });
      }
      if (err.message === "Produit introuvable") {
        return res.status(404).json({ error: "Produit introuvable" });
      }
      if (err.message === "Commande introuvable") {
        return res.status(404).json({ error: "Commande introuvable" });
      }
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};

exports.delete = (req, res) => {
  Commande.delete(req.params.id, (err, result) => {
    if (err) {
      if (err.message === "Commande introuvable") {
        return res.status(404).json({ error: "Commande introuvable" });
      }
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};
