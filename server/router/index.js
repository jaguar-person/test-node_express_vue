const router = require('express').Router();
const TodoRouter = require('./todoRouter');

router.use('/todos/', TodoRouter);

module.exports = router;