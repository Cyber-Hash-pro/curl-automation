import mongoose from 'mongoose'

const setuprepSchema = new mongoose.Schema({})

const Setuprep = mongoose.model('Setuprep', setuprepSchema)

export default Setuprep;