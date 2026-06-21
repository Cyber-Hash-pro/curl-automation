export const routeTemplate = (fileName: string) => `
import { Router } from 'express'
import { Gethelo } from '../controllers/${fileName}.controller'

const router = Router()

router.get('/', (req, res) => {
	Gethelo(req, res)
})

export default router
`