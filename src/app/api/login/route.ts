// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { cookies } from 'next/headers'
import { v4 as uuidv4 } from 'uuid';

import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore"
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
  req: Request
) {
  const allowedOrigin = process.env.ALLOWED_HOST
  const requestOrigin = req.headers.get('host');

  console.log(requestOrigin)

  if (allowedOrigin === requestOrigin) {
    if (!cookies().get('userId')) {
      const newUser = uuidv4()
      cookies().set('userId', newUser)
      // Initialize Firebase
      const app = initializeApp(firebaseConfig)
      const db = getFirestore(app)
      const userRef = doc(db, 'users', newUser);
      await setDoc(userRef, { points: [] }, { merge: true })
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
