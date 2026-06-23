import express from 'express'
import passport from './config/github.strategy.js'
import './db/connection.js'
import setuprepo from './routes/setuprep.routes.js'
import authgithub  from './routes/authgithub.routes'
import aimodel from './routes/aimodel.routes.js'
const app = express()

app.use(express.json())
app.use(passport.initialize())
app.use('/api/setuprepo', setuprepo)
app.use('/api/authgithub', authgithub) 
app.use('/api/ai-model',aimodel)

app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
	console.error('Unhandled backend error:', err)
	res.status(500).json({
		ok: false,
		message: 'Internal server error',
	})
})

export default app
// npx tsx cli/index.ts g module chat