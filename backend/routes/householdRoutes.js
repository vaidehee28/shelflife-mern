const router = require('express').Router();
const c = require('../controllers/householdController');
const { protect, requireHousehold } = require('../middleware/auth');

router.use(protect);
router.post('/', c.create);
router.post('/join', c.join);
router.get('/me', requireHousehold, c.getMine);
router.post('/leave', requireHousehold, c.leave);

module.exports = router;
