export const modelTemplate = (fileName: string) => {
	const modelName = fileName.charAt(0).toUpperCase() + fileName.slice(1)

	return `
import mongoose from 'mongoose'

const ${fileName}Schema = new mongoose.Schema({})

const ${modelName} = mongoose.model('${modelName}', ${fileName}Schema)

export default ${modelName};
`
}
