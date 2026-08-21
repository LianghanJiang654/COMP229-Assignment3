import 'dotenv/config'

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'YOUR_secret_key',
  mongoUri: process.env.MONGODB_URI || process.env.mongoUri || 'mongodb://127.0.0.1:27017/Portfolio',
  // Hardcoded Admin credentials (Assignment 3 requirement): on server startup, if no
  // user with this email exists yet, one is created automatically with role "admin".
  // Everyone else signs up normally through the SignUp form and gets role "user".
  adminEmail: process.env.ADMIN_EMAIL || 'admin@portfolio.com',
  adminPassword: process.env.ADMIN_PASSWORD || 'Admin@2026',
  adminName: process.env.ADMIN_NAME || 'Lianghan Jiang (Admin)'
}

export default config
