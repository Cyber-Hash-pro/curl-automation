
import { Request, Response } from 'express'
import Chat from '../models/chat.models'

export const createChat = async (req: Request, res: Response) => {

}

export const Gethelo = async (req: Request, res: Response) => {
	res.json({ ok: true, message: 'chat route ready' })
}
