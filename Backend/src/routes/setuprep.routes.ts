import { Router } from 'express'
import {Gethelo} from '../controllers/setuprep.controller'

const setuprepo = Router()

setuprepo.get('/', (req, res) => {
  
  Gethelo(req, res)
})

export default setuprepo