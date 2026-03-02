const router = require('express').Router();
const TodoController = require('../controller/todoController');

router.get('/', TodoController.getAllTodos);   
router.post('/', TodoController.createTodo);
router.put('/:id', TodoController.updateTodo);
router.delete('/:id', TodoController.deleteTodo);

module.exports = router;