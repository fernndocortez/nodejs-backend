const Router 					= require('koa-router');
const router 					= new Router({ prefix: '/v1/api' });
const multer       				= require('koa-multer');

const middleware 				= require('./middleware')
const signin                    = require('./web/signin')

router.use(middleware.log);
router.use(middleware.handleError);

// SIGNUP
router.post('/authentication/signup', signin.signin)


router.use(middleware.loadSession)


module.exports = router;
