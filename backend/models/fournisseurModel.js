const db = require('../config/db');

const Fournisseur = {
  getAll: (callback) => {
    db.query('SELECT * FROM fournisseur', callback);
  },
  getById: (id, callback) => {
    db.query('SELECT * FROM fournisseur WHERE idfrs = ?', [id], callback);
  },
  create: (data, callback) => {
    db.query('INSERT INTO fournisseur SET ?', data, callback);
  },
  update: (id, data, callback) => {
    db.query('UPDATE fournisseur SET ? WHERE idfrs = ?', [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM fournisseur WHERE idfrs = ?', [id], callback);
  },
};

module.exports = Fournisseur;
