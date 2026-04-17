import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
} from "firebase/auth"

import {auth} from "./firebase.js"

export const Register = (email, password) =>
{
    return createUserWithEmailAndPassword(auth, email.trim(), password)
    console.log("email")
}

export const Login = (email, password) =>
{
    return signInWithEmailAndPassword(auth, email.trim(), password)
    console.Log("senha")
}