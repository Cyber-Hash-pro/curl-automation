export const controllerTemplate = (fileName: string) => {
  const modelName = fileName.charAt(0).toUpperCase() + fileName.slice(1)

  return `
import { Request, Response } from 'express'
import ${modelName} from '../models/${fileName}.models'

export const create${modelName} = async (req: Request, res: Response) => {

}

export const Gethelo = async (req: Request, res: Response) => {
	res.json({ ok: true, message: '${fileName} route ready' })
}
`
}






