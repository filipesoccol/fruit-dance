// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { cookies } from 'next/headers'
import { v4 as uuidv4 } from 'uuid';

export async function GET(
  req: Request
) {
  const allowedOrigin = process.env.ALLOWED_HOST
  const requestOrigin = req.headers.get('host');

  if (allowedOrigin === requestOrigin) {
    if (!cookies().get('userId')) {
      const newUser = uuidv4()
      cookies().set('userId', newUser)
    }
    // Handle the request from the allowed origin
    return new Response('Login Completed', {
      status: 200
    });
  } else {
    // Reject the request with a 403 Forbidden status
    return new Response('Forbidden. Invalid request origin.', {
      status: 403
    });
  }
}
