
import { Request, Response } from 'express'
import Repopermission from '../models/repopermission.models'

export const createRepopermission = async (req: Request, res: Response) => {

}

export const Gethelo = async (req: Request, res: Response) => {
	res.json({ ok: true, message: 'repopermission route ready' })
}
