const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // soloina raha misy
  database: 'vente_moto_js'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('✅ Connexion à la base de données réussie');
});

module.exports = connection;
