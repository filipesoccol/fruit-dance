import { cookies } from 'next/headers'
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, doc, updateDoc, arrayUnion, setDoc, getDoc } from "firebase/firestore"
import { FruitGrid } from '@/classes/fruits';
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

export async function GET(
    req: Request,
) {
    const allowedOrigin = process.env.ALLOWED_HOST
    const requestOrigin = req.headers.get('host');

    try {
        if (allowedOrigin != requestOrigin) throw new Error(`Forbidden. Invalid request origin. ${requestOrigin}`)
        // Initialize Firebase
        const app = initializeApp(firebaseConfig)
        const db = getFirestore(app)

        const fruits = new FruitGrid()
        const scoreRef = doc(db, 'seeds', fruits.seed.replaceAll('/', '-'));
        const score = await getDoc(scoreRef)

        // Handle the request from the allowed origin
        return new Response(score.exists() ? JSON.stringify(score.data()) : JSON.stringify({ points: 0 }), {
            status: 200
        });
    } catch (err: any) {
        // Reject the request with a 403 Forbidden status
        console.log(err)
        return new Response(JSON.stringify({ points: 0 }), {
            status: 403
        });
    }
}
