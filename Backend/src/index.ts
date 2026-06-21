import express from 'express'
import setuprepo from './routes/setuprep.routes.js'

const app = express()

app.use(express.json())
app.use('/api/setuprepo', setuprepo)

export default app