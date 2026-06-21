import express from 'express'
import setuprepo from './routes/setuprep.routes.js'
import authgithub  from './routes/authgithub.routes'

const app = express()

app.use(express.json())
app.use('/api/setuprepo', setuprepo)
app.use('/api/authgithub', authgithub)

export default app
// npx tsx cli/index.ts g module chat