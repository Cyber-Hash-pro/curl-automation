
import { Router } from 'express'
import { Gethelo } from '../controllers/repopermission.controller'

const router = Router()

router.get('/', (req, res) => {
	Gethelo(req, res)
})

export default router
