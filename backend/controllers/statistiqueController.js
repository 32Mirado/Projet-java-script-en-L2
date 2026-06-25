const db = require('../config/db');

exports.getVentesParMois = (req, res) => {
    const sql = `
        SELECT DATE_FORMAT(datecom, '%Y-%m') AS mois,
               SUM(quantitecom * p.prix) AS total
        FROM commande_produit cp
        JOIN produit p ON cp.idpro = p.idpro
        JOIN commande c ON cp.idcom = c.idcom
        GROUP BY mois
        ORDER BY mois
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.error('Erreur récupération stats :', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(result);
    });
};
