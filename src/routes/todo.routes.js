const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todo.controller');
const auth = require('../middleware/auth.middleware');

router.use(auth);

router.post('/', todoController.create);
router.get('/', todoController.list);
router.put('/:id', todoController.update);
router.delete('/:id', todoController.remove);

module.exports = router;

