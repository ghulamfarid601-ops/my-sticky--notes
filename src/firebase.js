import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB4JE4a5fOgnTy8-XSonC_nDpYFldIBltc",
  authDomain: "asia123-2833a.firebaseapp.com",
  databaseURL: "https://asia123-2833a-default-rtdb.firebaseio.com",
  projectId: "asia123-2833a",
  storageBucket: "asia123-2833a.firebasestorage.app",
  messagingSenderId: "609062481957",
  appId: "1:609062481957:web:3da131aed467a626d1cfcc"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);