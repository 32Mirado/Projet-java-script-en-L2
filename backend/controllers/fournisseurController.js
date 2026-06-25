const Fournisseur = require('../models/fournisseurModel');

exports.getAll = (req, res) => {
  Fournisseur.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  Fournisseur.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
};

exports.create = (req, res) => {
  Fournisseur.create(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Fournisseur ajouté avec succès' });
  });
};

exports.update = (req, res) => {
  Fournisseur.update(req.params.id, req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Fournisseur modifié avec succès' });
  });
};

exports.delete = (req, res) => {
  Fournisseur.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Fournisseur supprimé avec succès' });
  });
};
