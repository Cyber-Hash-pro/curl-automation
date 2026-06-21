import { Router } from 'express'

const setuprepo = Router()

setuprepo.get('/', (_req, res) => {
  res.json({ ok: true, message: 'setup repo route ready' })
})

export default setuprepo