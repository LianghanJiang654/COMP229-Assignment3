import express from 'express'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import Template from './../template.js'
import userRoutes from './routes/user.routes.js'
import contactRoutes from './routes/contact.routes.js'
import authRoutes from './routes/auth.routes.js'
import projectRoutes from './routes/project.routes.js'
import qualificationRoutes from './routes/qualification.routes.js'

const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(compress())
app.use(helmet())
app.use(cors())

app.get('/', (req, res) => {
  res.status(200).send(Template())
})

app.use('/', userRoutes)
app.use('/', contactRoutes)
app.use('/', authRoutes)
app.use('/', projectRoutes)
app.use('/', qualificationRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

// Central error handler — express-jwt-style auth errors and anything unexpected
// come back as clean JSON instead of an HTML stack trace.
app.use((err, req, res, next) => {
  if (err) {
    console.error(err)
    return res.status(err.status || 500).json({ error: err.message || 'Something went wrong' })
  }
  next()
})

export default app
