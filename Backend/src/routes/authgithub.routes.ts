
import { Router } from 'express'
import { Gethelo } from '../controllers/authgithub.controller'

const router = Router()

router.get('/', (req, res) => {
	Gethelo(req, res)
})

router.get


export default router
