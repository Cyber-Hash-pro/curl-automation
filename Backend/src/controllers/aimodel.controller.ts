
import { Request, Response } from 'express'
import Aimodel from '../models/aimodel.models'

export const createAimodel = async (req: Request, res: Response) => {

}

export const Gethelo = async (req: Request, res: Response) => {
	res.json({ ok: true, message: 'aimodel route ready' })
}
