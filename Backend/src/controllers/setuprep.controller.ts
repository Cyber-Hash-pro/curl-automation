import mongoose from 'mongoose'
import { Request, Response } from 'express'
import Setuprep from '../models/setuprep.models'
export const createSetuprep = async (req: Request, res: Response) => {

}
export const Gethelo = async (req: Request, res: Response) => {
  res.json({ ok: true, message: 'setup repo route ready' })
}