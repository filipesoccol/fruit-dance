import type { NextApiRequest } from 'next'
import { v4 as uuidv4 } from 'uuid';
import { parse } from 'cookie';

export function generateUserId() {
    return uuidv4();
}

export function getUserIdFromCookie(req: NextApiRequest) {
    const cookies = parse(req.headers.cookie || '');
    return cookies.userId || null;
}