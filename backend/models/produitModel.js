const db = require('../config/db');

const Produit = {
  getAll: (callback) => {
    db.query('SELECT * FROM produit', callback);
  },
  getById: (id, callback) => {
    db.query('SELECT * FROM produit WHERE idpro = ?', [id], callback);
  },
  create: (data, callback) => {
    db.query('INSERT INTO produit SET ?', data, callback);
  },
  update: (id, data, callback) => {
    db.query('UPDATE produit SET ? WHERE idpro = ?', [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM produit WHERE idpro = ?', [id], callback);
  },
};

module.exports = Produit;
