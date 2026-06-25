const db = require('../config/db')

exports.getFactureById = (req, res) => {
  const idcom = req.params.idcom;
  const sql = `
  SELECT 
    commande.idcom, 
    commande.datecom,
    client.nomcli, 
    client.prenomcli,
    produit.nompro, 
    produit.prix,      -- ovaina eto
    commande.quantitecom,
    (commande.quantitecom * produit.prix) AS total  -- ovaina eto koa
  FROM commande
  JOIN client ON commande.idcli = client.idcli
  JOIN produit ON commande.idpro = produit.idpro
  WHERE commande.idcom = ?
`;


  db.query(sql, [idcom], (err, results) => {  // notez results
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ message: "Facture non trouvée" });

    // Construire une structure regroupée pour la facture
    const facture = {
      idcom: results[0].idcom,
      datecom: results[0].datecom,
      nomcli: results[0].nomcli,
      prenomcli: results[0].prenomcli,
      produits: results.map(row => ({
        nompro: row.nompro,
        prix: row.prix,
        quantitecom: row.quantitecom,
        total: row.total
      })),
      totalGeneral: results.reduce((sum, row) => sum + row.total, 0)
    };

    res.json(facture);
  });
};
