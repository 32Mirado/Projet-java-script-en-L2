const Produit = require('../models/produitModel');

exports.getAll = (req, res) => {
  Produit.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  Produit.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
};

exports.create = (req, res) => {
  Produit.create(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Produit ajouté avec succès' });
  });
};

exports.update = (req, res) => {
  Produit.update(req.params.id, req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Produit modifié avec succès' });
  });
};

exports.delete = (req, res) => {
  Produit.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Produit supprimé avec succès' });
  });
};
