import express from 'express'
import userCtrl from '../controllers/user.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

// Public signup — anyone can create an account this way; role always defaults to "user".
router.route('/api/users').post(userCtrl.create)
// Only the Admin can list every registered user.
router.route('/api/users').get(authCtrl.requireSignin, authCtrl.isAdmin, userCtrl.list)

router.param('userId', userCtrl.userByID)

router.route('/api/users/:userId')
  .get(authCtrl.requireSignin, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.remove)

export default router
