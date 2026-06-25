const db = require('../config/db');

const Commande = {
  getAll: (callback) => {
    db.query('SELECT * FROM commande', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM commande WHERE idcom = ?', [id], callback);
  },

  create: (data, callback) => {
    const { idcli, idpro, quantitecom, datecom } = data;

    // 1. Vérifier stock produit
    db.query('SELECT quantitestock FROM produit WHERE idpro = ?', [idpro], (err, results) => {
      if (err) return callback(err);
      if (results.length === 0) return callback(new Error("Produit introuvable"));

      const stockDispo = results[0].quantitestock;

      if (quantitecom > stockDispo) {
        return callback(new Error("Stock insuffisant"));
      }

      // 2. Insérer la commande
      db.query(
        'INSERT INTO commande (idcli, idpro, quantitecom, datecom) VALUES (?, ?, ?, ?)',
        [idcli, idpro, quantitecom, datecom],
        (err, result) => {
          if (err) return callback(err);

          // 3. Décrémenter le stock
          db.query(
            'UPDATE produit SET quantitestock = quantitestock - ? WHERE idpro = ?',
            [quantitecom, idpro],
            (err2) => {
              if (err2) return callback(err2);
              callback(null, { idcom: result.insertId });
            }
          );
        }
      );
    });
  },

  update: (id, data, callback) => {
    const { idpro, quantitecom } = data;

    // 1. Récupérer l'ancienne commande
    db.query('SELECT quantitecom, idpro FROM commande WHERE idcom = ?', [id], (err, results) => {
      if (err) return callback(err);
      if (results.length === 0) return callback(new Error("Commande introuvable"));

      const ancienneQte = results[0].quantitecom;
      const ancienProd = results[0].idpro;

      // 2. Remettre le stock de l'ancien produit
      db.query(
        'UPDATE produit SET quantitestock = quantitestock + ? WHERE idpro = ?',
        [ancienneQte, ancienProd],
        (err2) => {
          if (err2) return callback(err2);

          // 3. Vérifier stock du nouveau produit
          db.query('SELECT quantitestock FROM produit WHERE idpro = ?', [idpro], (err3, results2) => {
            if (err3) return callback(err3);
            if (results2.length === 0) return callback(new Error("Produit introuvable"));

            const stockDispo = results2[0].quantitestock;

            if (quantitecom > stockDispo) {
              // Annuler : remettre l’ancien stock
              db.query(
                'UPDATE produit SET quantitestock = quantitestock - ? WHERE idpro = ?',
                [ancienneQte, ancienProd]
              );
              return callback(new Error("Stock insuffisant"));
            }

            // 4. Mettre à jour la commande
            db.query('UPDATE commande SET ? WHERE idcom = ?', [data, id], (err4) => {
              if (err4) return callback(err4);

              // 5. Décrémenter le stock du nouveau produit
              db.query(
                'UPDATE produit SET quantitestock = quantitestock - ? WHERE idpro = ?',
                [quantitecom, idpro],
                (err5) => {
                  if (err5) return callback(err5);
                  callback(null, { message: "Commande modifiée" });
                }
              );
            });
          });
        }
      );
    });
  },

  delete: (id, callback) => {
    // 1. Récupérer la commande avant suppression
    db.query('SELECT quantitecom, idpro FROM commande WHERE idcom = ?', [id], (err, results) => {
      if (err) return callback(err);
      if (results.length === 0) return callback(new Error("Commande introuvable"));

      const { quantitecom, idpro } = results[0];

      // 2. Supprimer la commande
      db.query('DELETE FROM commande WHERE idcom = ?', [id], (err2) => {
        if (err2) return callback(err2);

        // 3. Remettre le stock
        db.query(
          'UPDATE produit SET quantitestock = quantitestock + ? WHERE idpro = ?',
          [quantitecom, idpro],
          (err3) => {
            if (err3) return callback(err3);
            callback(null, { message: "Commande supprimée" });
          }
        );
      });
    });
  }
};

module.exports = Commande;
