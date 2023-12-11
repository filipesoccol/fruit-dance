import { cookies } from 'next/headers'
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, doc, updateDoc, arrayUnion, setDoc, getDoc } from "firebase/firestore/lite"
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
        if (!body.points) throw new Error('No points to be verified.')
        if (!body.moves) throw new Error('NO moves registered.')

        const fruits = new FruitGrid()
        body.moves.forEach((m: number) => {
            fruits.endTurn(m)
        })
        const endHarvest = fruits.endHarvest()

        if (body.points != endHarvest.points) throw new Error('Different points calculated.')
        if (body.seed != fruits.seed) throw new Error('Different seed from the server.')

        const userRef = doc(db, 'users', userId.value);
        try {
            // If not able to update, will create a new user
            await updateDoc(userRef, { points: arrayUnion(body) })
        } catch {
            await setDoc(userRef, { points: arrayUnion(body) }, { merge: true })
        }

        const scoreRef = doc(db, 'seeds', fruits.seed.replaceAll('/', '-'));
        const currentScore = await getDoc(scoreRef)

        if (!currentScore.exists()) {
            // console.log('WILL CREATE', currentScore.data())
            await setDoc(scoreRef, {
                points: body.points
            })
        } else if (body.points > currentScore.data().points) {
            // console.log('WILL UPDATE', currentScore.data())
            await updateDoc(scoreRef, {
                points: body.points
            })
        }
        // Handle the request from the allowed origin
        return new Response('Score saved.', {
            status: 200
        });
    } catch (err: any) {
        // Reject the request with a 403 Forbidden status
        console.log(err)
        return new Response(JSON.stringify(err.message), {
            status: 403
        });
    }
}
