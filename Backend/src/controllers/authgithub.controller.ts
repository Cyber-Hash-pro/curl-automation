
import { NextFunction, Request, RequestHandler, Response } from 'express'
import passport from '../config/github.strategy'
import Authgithub from '../models/authgithub.models'

export const createAuthgithub: RequestHandler = passport.authenticate('github', {
	scope: ['user:email'],
	session: false,
})

export const handleGithubCallback: RequestHandler = (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	passport.authenticate(
		'github',
		{ session: false },
		async (error: unknown, user: unknown, info: unknown) => {
			if (error) {
				console.error('GitHub OAuth callback error:', error)
				return res.status(500).json({
					ok: false,
					message: 'GitHub OAuth callback failed',
					error: error instanceof Error ? error.message : String(error),
					info,
				})
			}

			if (!user) {
				return res.status(401).json({
					ok: false,
					message: 'GitHub authentication failed',
					info,
				})
			}

			try {
				const githubUser = user as {
					accessToken: string
					profile: {
						id: string
						username?: string
						displayName?: string
						profileUrl?: string
						photos?: Array<{ value: string }>
					}
				}

				const savedUser = await Authgithub.findOneAndUpdate(
					{ githubId: githubUser.profile.id },
					{
						githubId: githubUser.profile.id,
						username: githubUser.profile.username,
						displayName: githubUser.profile.displayName,
						profileUrl: githubUser.profile.profileUrl,
						avatarUrl: githubUser.profile.photos?.[0]?.value,
						accessToken: githubUser.accessToken,
					},
					{
						upsert: true,
						new: true,
						setDefaultsOnInsert: true,
					},
				)

				return res.json({
					ok: true,
					message: 'GitHub authentication successful',
					user: savedUser,
				})
			} catch (dbError) {
				console.error('GitHub user save error:', dbError)
				return res.status(500).json({
					ok: false,
					message: 'Failed to save GitHub user',
					error: dbError instanceof Error ? dbError.message : String(dbError),
				})
			}
		},
	)(req, res, next)
}

export const Gethelo = async (req: Request, res: Response) => {
	res.json({ ok: true, message: 'authgithub route ready' })
}
