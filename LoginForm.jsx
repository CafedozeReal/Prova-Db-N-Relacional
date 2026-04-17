import React from 'react'
import {useState} from 'react'
import "./Login.css"
import { Login, Register } from '../assets/register'
import { signOut } from "firebase/auth"
import {auth} from "../assets/firebase.js"

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        try {
          await Register(email, password);
          alert("Registrado com sucesso!");
        } catch (err) {
          alert(err.message);
        }
      };
    
      const handleLogin = async () => {
        try {
          await Login(email, password);
          alert("Logado!");
        } catch (err) {
          alert(err.message);
        }
      };

      const handleLogout = async () => {
        try {
          await signOut(auth)
          alert("Deslogado com sucesso")
        } catch (error) {
          console.error(error)
        }
      }

  return (
    <div className='login_div'>
      <input 
      type='email'
      placeholder="Email" 
      id="email" 
      className="form"
      onChange={(e) => setEmail(e.target.value)}
      ></input>
      
      <input 
      type='password' 
      placeholder="Senha" 
      id="senha" 
      className="form"
      onChange={(e) => setPassword(e.target.value)}
      ></input>

      <div className='login_section'>
        <button onClick={() => handleRegister()} className='criar'>Criar conta</button>
        <button onClick={() => handleLogin()} className='entrar'>Entrar</button>
        <button onClick={handleLogout} className='sair'>Sair</button>
      </div>
    </div>
  )
}

export default LoginForm
