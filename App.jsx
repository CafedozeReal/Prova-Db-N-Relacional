import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LoginForm from './components/LoginForm'
import Lista from './components/Lista'

function App() {

  return (
    <>
      <section id="center">
        <LoginForm/>
        <br/>
        <Lista/>
      </section>

      <section id="spacer">
      <ul>
        <li>André Luis Alves</li>
        <li>Data: 14/04/2026</li>
        <hr />
      </ul>
    </section>
    </>
  )
}

export default App
