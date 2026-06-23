import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const mongoUri =
	process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/curl_automation'

let connectionPromise: Promise<typeof mongoose> | null = null

const connectDb = async (): Promise<typeof mongoose> => {
	if (mongoose.connection.readyState === 1) {
		return mongoose
	}

	if (!connectionPromise) {
		connectionPromise = mongoose.connect(mongoUri)
	}

	return connectionPromise
}

connectDb().catch((error) => {
	console.error('MongoDB connection failed:', error)
})

export default connectDb