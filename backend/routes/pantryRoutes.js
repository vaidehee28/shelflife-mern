const router = require('express').Router();
const c = require('../controllers/pantryController');
const { protect, requireHousehold } = require('../middleware/auth');

router.use(protect, requireHousehold);
router.route('/').get(c.list).post(c.create);
router.route('/:id').get(c.getOne).put(c.update).delete(c.remove);
router.patch('/:id/decrement', c.decrement);
router.patch('/:id/increment', c.increment);

module.exports = router;
