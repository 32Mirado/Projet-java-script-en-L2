const db = require('../config/db');

exports.getAllClients = (req, res) => {
  db.query('SELECT * FROM client', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getClientById = (req, res) => {
  db.query('SELECT * FROM client WHERE idcli = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
};

exports.createClient = (req, res) => {
  const { nomcli, prenomcli, adressecli, cincli, telephonecli } = req.body;
  db.query(
    'INSERT INTO client (nomcli, prenomcli, adressecli, cincli, telephonecli) VALUES (?, ?, ?, ?, ?)',
    [nomcli, prenomcli, adressecli, cincli, telephonecli],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ idcli: result.insertId, ...req.body });
    }
  );
};

exports.updateClient = (req, res) => {
  const { nomcli, prenomcli, adressecli, cincli, telephonecli } = req.body;
  db.query(
    'UPDATE client SET nomcli=?, prenomcli=?, adressecli=?, cincli=?, telephonecli=? WHERE idcli = ?',
    [nomcli, prenomcli, adressecli, cincli, telephonecli, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ idcli: req.params.id, ...req.body });
    }
  );
};

exports.deleteClient = (req, res) => {
  db.query('DELETE FROM client WHERE idcli = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Client supprimé' });
  });
};
