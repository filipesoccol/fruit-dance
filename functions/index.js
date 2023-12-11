/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

// const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });


/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { onDocumentWritten } = require("firebase-functions/v2/firestore");

// The Firebase Admin SDK to access Firestore.
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

// import { FruitGrid } from "../../src/classes/fruits";

initializeApp();

// Start writing functions
// https://firebase.google.com/docs/functions/typescript

// export const helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

const { FruitGrid } = require('./fruits.js');

exports.updateHighScoreV3 = onDocumentWritten("users/{userId}/points/{date}",
  async (event) => {
    // const userId = event.params.userId;
    const newScore = event.data;
    const date = event.params.date;

    if (!newScore) {
      console.log("No data associated with the event");
      return;
    }
    const newScoreValue = newScore.after.data();

    const firestore = await getFirestore();

    // Retrieve the current high score for the corresponding game document
    const gameRef = firestore.collection("seeds").doc(date);
    const gameSnapshot = await gameRef.get();
    const currentHighScore = gameSnapshot.data()?.points || 0;

    // Retrieve user data to store along with leaderboard
    const userRef = firestore.collection("users").doc(event.params.userId);
    const fetchedUser = await userRef.get();
    const username = fetchedUser.data()?.name || "";

    // Compare the new score to the current high score
    if (newScoreValue && newScoreValue.points > currentHighScore) {
      if (!newScoreValue.points) {
        logger.warn("No points to verify! Ignoring this update.");
        return
      }
      if (!newScoreValue.moves) {
        logger.warn("No moves to verify! Ignoring this update.");
        return
      }

      const fruits = new FruitGrid(date);
      newScoreValue.moves.forEach((m) => {
        fruits.endTurn(m);
      });
      const endHarvest = fruits.endHarvest();

      if (newScoreValue.points != endHarvest.points) {
        logger.warn("Different points calculated.");
        return
      }
      // Update the high score in the corresponding game document
      await gameRef.set(
        {
          points: newScoreValue.points,
          user: username,
        },
        { merge: true },
      );
      logger.info("Highscore Updated!");
    }
  });
