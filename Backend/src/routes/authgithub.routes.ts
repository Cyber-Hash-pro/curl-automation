
import { Router } from 'express'
import {
	Gethelo,
	createAuthgithub,
	handleGithubCallback,
} from '../controllers/authgithub.controller'

const router = Router()

router.get('/', Gethelo)
router.get('/github', createAuthgithub)
router.get('/github/callback', handleGithubCallback)


export default router
