import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'
import config from '../../config/config.js'

const signin = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email })
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }
    if (!user.authenticate(req.body.password)) {
      return res.status(401).json({ error: "Email and password don't match." })
    }
    const token = jwt.sign({ _id: user._id, role: user.role }, config.jwtSecret, { expiresIn: '7d' })
    res.cookie('t', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 })
    return res.json({
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role }
    })
  } catch (err) {
    return res.status(401).json({ error: 'Could not sign in' })
  }
}

const signout = (req, res) => {
  res.clearCookie('t')
  return res.status(200).json({ message: 'Signed out' })
}

// Reads "Authorization: Bearer <token>" (falls back to the "t" cookie), verifies it,
// and attaches the decoded payload to req.auth for downstream middleware/controllers.
const requireSignin = (req, res, next) => {
  const header = req.headers.authorization
  const bearerToken = header && header.startsWith('Bearer ') ? header.slice(7) : null
  const token = bearerToken || req.cookies?.t

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: no token provided' })
  }
  try {
    req.auth = jwt.verify(token, config.jwtSecret)
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: invalid or expired token' })
  }
}

// Only lets a signed-in user act on their own profile (used for /api/users/:userId edits).
const hasAuthorization = (req, res, next) => {
  const authorized = req.profile && req.auth && String(req.profile._id) === String(req.auth._id)
  if (!authorized) {
    return res.status(403).json({ error: 'User is not authorized' })
  }
  next()
}

// Restricts a route to the hardcoded Admin role — used to gate create/update/delete
// on Project, Qualification (Education), and Contact records.
const isAdmin = (req, res, next) => {
  if (!req.auth || req.auth.role !== 'admin') {
    return res.status(403).json({ error: 'Admin resource — access denied.' })
  }
  next()
}

export default { signin, signout, requireSignin, hasAuthorization, isAdmin }
