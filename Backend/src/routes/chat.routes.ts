
import { Router } from 'express'
import { Gethelo } from '../controllers/chat.controller'

const router = Router()

router.get('/', (req, res) => {
	Gethelo(req, res)
})

export default router
