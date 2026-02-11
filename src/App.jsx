import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MiniPoll from './components/MiniPoll/MiniPoll'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MiniPoll/>
    </>
  )
}

export default App
