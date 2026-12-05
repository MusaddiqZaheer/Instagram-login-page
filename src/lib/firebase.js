import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBhdm_IKT6DS_UvcGzVb2BHIJ4mUBVXkOI",
  authDomain: "instagrm-9dcd7.firebaseapp.com",
  projectId: "instagrm-9dcd7",
  storageBucket: "instagrm-9dcd7.firebasestorage.app",
  messagingSenderId: "410219805431",
  appId: "1:410219805431:web:6216ec18b49038c4c671f2",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
