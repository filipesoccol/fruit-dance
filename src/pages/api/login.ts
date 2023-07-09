// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import { serialize } from 'cookie';
import { getUserIdFromCookie, generateUserId } from '../../classes/users'

type Data = {
  message: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const allowedOrigin = process.env.ALLOWED_HOST
  const requestOrigin = req.headers.host;

  if (allowedOrigin === requestOrigin) {
    if (!getUserIdFromCookie(req)) {
      const userId = generateUserId()
      res.setHeader('Set-Cookie', serialize('userId', userId, { path: '/' }));
    }
    // Handle the request from the allowed origin
    res.status(200).json({
      message: 'Login Completed.'
    });
  } else {
    // Reject the request with a 403 Forbidden status
    res.status(403).json({
      message: 'Forbidden. Invalid request origin.'
    });
  }
}
