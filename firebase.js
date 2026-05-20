// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDvWkD6sbEBX2xkX3YiOwgEcJImk2ICYY0",
  authDomain: "studentcompanionapp-42378.firebaseapp.com",
  databaseURL: "https://studentcompanionapp-42378-default-rtdb.firebaseio.com/",
  projectId: "studentcompanionapp-42378",
  storageBucket: "studentcompanionapp-42378.firebasestorage.app",
  messagingSenderId: "713290833647",
  appId: "1:713290833647:web:6d06ec8e83140a6885451a",
  measurementId: "G-6HCNBX8VZ9",
};

const app = initializeApp(firebaseConfig);

// Use AsyncStorage persistence so login survives app restarts
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
export default app;
