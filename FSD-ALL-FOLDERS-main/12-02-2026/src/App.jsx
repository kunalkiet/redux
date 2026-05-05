import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { EventToDo } from './components/EventToDo'
import Counter from './Counter'

function App() {

  return (
    <>
      <EventToDo/>
      <Counter/>
    </>
  )
}

export default App
