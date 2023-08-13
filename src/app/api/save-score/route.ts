import { cookies } from 'next/headers'
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, doc, updateDoc, arrayUnion, setDoc } from "firebase/firestore"
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: process.env.FIREBASE_KEY,
    authDomain: "test-project-eff92.firebaseapp.com",
    databaseURL: "https://test-project-eff92.firebaseio.com",
    projectId: "test-project-eff92",
    storageBucket: "test-project-eff92.appspot.com",
    messagingSenderId: "1047628407074",
    appId: "1:1047628407074:web:00de96979986d78e3c457b"
};

export async function POST(
    req: Request,
) {
    const allowedOrigin = process.env.ALLOWED_HOST
    const requestOrigin = req.headers.get('host');

    try {
        if (allowedOrigin != requestOrigin) throw new Error('Forbidden. Invalid request origin.')
        const userId = cookies().get('userId')
        if (!userId) throw new Error('No user connected.')
        if (!req.body) throw new Error('Request body is empty.')
        // Initialize Firebase
        const app = initializeApp(firebaseConfig)
        const db = getFirestore(app)

        const body = await req.json()
        if (!body.seed) throw new Error('No Seed defined.')
        if (!body.points) throw new Error('No points to be verified.')
        if (body.grid.length < 36) throw new Error('Grid size incorrect.')

        const userRef = doc(db, 'users', userId.value);
        await updateDoc(userRef, {
            points: arrayUnion(body)
        })
        // Handle the request from the allowed origin
        return new Response('Score saved.', {
            status: 200
        });
    } catch (err: any) {
        // Reject the request with a 403 Forbidden status
        console.log(err)
        return new Response('err.message', {
            status: 403
        });
    }
}
