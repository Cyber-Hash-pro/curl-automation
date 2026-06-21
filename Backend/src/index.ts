import express from 'express'
import setuprepo from './routes/setrepo.js'

const app = express()

app.use(express.json())
app.use('/setuprepo', setuprepo)

export default app