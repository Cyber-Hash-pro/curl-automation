
import mongoose from 'mongoose'

const authgithubSchema = new mongoose.Schema(
	{
		githubId: {
			type: String,
			required: true,
			unique: true,
		},
		username: {
			type: String,
		},
		displayName: {
			type: String,
		},
		profileUrl: {
			type: String,
		},
		avatarUrl: {
			type: String,
		},
		accessToken: {
			type: String,
		},
	},
	{
		timestamps: true,
	},
)

const Authgithub = mongoose.model('Authgithub', authgithubSchema)

export default Authgithub;
