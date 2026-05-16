const router = require('express').Router();
const {
  getTasks, createTask, updateTask, deleteTask, reorderTasks,
} = require('../controllers/taskController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', getTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.patch('/reorder', reorderTasks);

module.exports = router;
