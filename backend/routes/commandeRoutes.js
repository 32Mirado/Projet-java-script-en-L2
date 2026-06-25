// routes/commandeRoutes.js
const express = require('express');
const router = express.Router();
const commandeController = require('../controllers/commandeController');

router.get('/', commandeController.getAll);
router.get('/:id', commandeController.getById);
router.post('/', commandeController.create);
router.put('/:id', commandeController.update);
router.delete('/:id', commandeController.delete);

module.exports = router;
