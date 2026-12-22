const router = require('express').Router();
const c = require('../controllers/shoppingController');
const { protect, requireHousehold } = require('../middleware/auth');

router.use(protect, requireHousehold);
router.route('/').get(c.list).post(c.create);
router.route('/:id').patch(c.update).delete(c.remove);

module.exports = router;
