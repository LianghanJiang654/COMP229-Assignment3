import Contact from '../models/contact.model.js'
import extend from 'lodash/extend.js'
import errorHandler from '../helpers/dbErrorHandler.js'

const create = async (req, res) => {
  const contact = new Contact(req.body)
  try {
    await contact.save()
    return res.status(200).json(contact)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const list = async (req, res) => {
  try {
    const contacts = await Contact.find().select('firstname lastname email created')
    res.json(contacts)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const contactByID = async (req, res, next, id) => {
  try {
    const contact = await Contact.findById(id)
    if (!contact) return res.status(400).json({ error: 'Contact not found' })
    req.contact = contact
    next()
  } catch (err) {
    return res.status(400).json({ error: 'Could not retrieve contact' })
  }
}

// Bug fix: this used to null out req.contact before returning it, so GET /api/contacts/:id
// always responded with `null`. It now returns the actual contact document.
const read = (req, res) => {
  return res.json(req.contact)
}

const update = async (req, res) => {
  try {
    let contact = req.contact
    contact = extend(contact, req.body)
    await contact.save()
    res.json(contact)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

// Bug fix: this used to null out deletedContact before returning it, so DELETE
// always responded with `null` even on success. It now returns the deleted document.
const remove = async (req, res) => {
  try {
    const contact = req.contact
    const deletedContact = await contact.deleteOne()
    res.json(deletedContact)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

export default { create, contactByID, read, list, remove, update }
