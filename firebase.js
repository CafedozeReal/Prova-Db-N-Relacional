import {initializeApp} from "firebase/app"
import {getAuth} from "firebase/auth"
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmjPBYrlsKWDtX8MaZz3sHdmVn_AoBJfs",
  authDomain: "andretodolist.firebaseapp.com",
  projectId: "andretodolist",
  storageBucket: "andretodolist.firebasestorage.app",
  messagingSenderId: "958403237109",
  appId: "1:958403237109:web:fa7fe18f9c5b9f1249a1bc"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app);