
import { Request, Response } from 'express'
import Authgithub from '../models/authgithub.models'

export const createAuthgithub = async (req: Request, res: Response) => {

}

export const Gethelo = async (req: Request, res: Response) => {
	res.json({ ok: true, message: 'authgithub route ready' })
}
