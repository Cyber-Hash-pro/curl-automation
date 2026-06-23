import passport from 'passport'
import { Strategy as GitHubStrategy } from 'passport-github2'
import dotenv from 'dotenv'
dotenv.config()

class CustomGitHubStrategy extends GitHubStrategy {
  authorizationParams() {
    return {
      prompt: 'select_account',
    }
  }
}
const clientID = process.env.GITHUB_CLIENT_ID?.trim()
const clientSecret = process.env.GITHUB_CLIENT_SECRET?.trim()
const callbackURL =
  process.env.GITHUB_CALLBACK_URL?.trim() ??
  'http://localhost:3000/api/authgithub/github/callback'

if (!clientID || !clientSecret) {
	throw new Error('Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET in .env')
}


passport.use(
  new CustomGitHubStrategy(
    {
      clientID,
      clientSecret,
      callbackURL,
    },
    async (
		accessToken: string,
		refreshToken: string,
		profile: {
			id: string
			username?: string
			displayName?: string
			profileUrl?: string
			photos?: Array<{ value: string }>
		},
		done: (error: unknown, user?: unknown) => void,
	) => {
      try {
    return done(null, {
      accessToken,
      profile,
    })
      } catch (error) {
        return done(error as Error)
      }
    },
  ),
)

export default passport