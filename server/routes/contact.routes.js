import express from 'express'
import contactCtrl from '../controllers/contact.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

router.route('/api/contacts')
  // Anyone can submit the Contact form (create) — that's the public "Contact me" use case.
  .post(contactCtrl.create)
  // Only the Admin can see the list of submitted messages.
  .get(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.list)

router.route('/api/contacts/:contactId')
  .get(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.remove)

router.param('contactId', contactCtrl.contactByID)

export default router
