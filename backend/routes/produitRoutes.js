const express = require('express');
const router = express.Router();
const produitController = require('../controllers/produitController');

router.get('/', produitController.getAll);
router.get('/:id', produitController.getById);
router.post('/', produitController.create);
router.put('/:id', produitController.update);
router.delete('/:id', produitController.delete);

module.exports = router;
