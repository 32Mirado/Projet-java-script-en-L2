const db = require('../config/db');

const Client = {
  getAll: (callback) => {
    db.query('SELECT * FROM client', callback);
  },
  getById: (id, callback) => {
    db.query('SELECT * FROM client WHERE idcli = ?', [id], callback);
  },
  create: (data, callback) => {
    db.query('INSERT INTO client SET ?', data, callback);
  },
  update: (id, data, callback) => {
    db.query('UPDATE client SET ? WHERE idcli = ?', [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM client WHERE idcli = ?', [id], callback);
  },
};

module.exports = Client;
