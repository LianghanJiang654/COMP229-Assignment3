import 'dotenv/config'
import config from './config/config.js'
import app from './server/express.js'
import mongoose from 'mongoose'
import User from './server/models/user.model.js'

mongoose.Promise = global.Promise
mongoose.connect(config.mongoUri)
  .then(async () => {
    console.log('Connected to the database!')
    await seedAdmin()
  })
  .catch((err) => {
    console.error(`Unable to connect to database: ${config.mongoUri}`, err)
  })

mongoose.connection.on('error', () => {
  throw new Error(`unable to connect to database: ${config.mongoUri}`)
})

// Assignment 3 requirement: "Hardcode the Admin role credentials in your MongoDB
// database." On startup, if no user with the hardcoded admin email exists yet,
// create one with role "admin". Every other account is created through the normal
// SignUp form and always gets role "user".
async function seedAdmin() {
  try {
    const existingAdmin = await User.findOne({ email: config.adminEmail })
    if (existingAdmin) {
      console.log(`Admin account already exists (${config.adminEmail}).`)
      return
    }
    const admin = new User({
      name: config.adminName,
      email: config.adminEmail,
      password: config.adminPassword,
      role: 'admin'
    })
    await admin.save()
    console.log(`Seeded hardcoded Admin account: ${config.adminEmail}`)
  } catch (err) {
    console.error('Could not seed admin account:', err.message)
  }
}

app.listen(config.port, (err) => {
  if (err) {
    console.log(err)
  }
  console.info('Server started on port %s.', config.port)
})
