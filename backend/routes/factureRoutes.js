// routes/factureRoutes.js
const express = require('express');
const router = express.Router();
const { getFactureById } = require('../controllers/factureController');

router.get('/:idcom', getFactureById);

module.exports = router;
