'use client'

import { FormEvent, useState } from "react"

/* ---------- PURE HELPER ---------- */
const generateRandomNumber = (max: number): number => {
  return Math.floor(Math.random() * max) + 1
}

const Page = () => {
  const [randomNumber, setRandomNumber] = useState<number>(
    generateRandomNumber(10)
  )
  const [guess, setGuess] = useState<string>("")
  const [message, setMessage] = useState<string>(
    "Guess a number between 1 and 10"
  )
  const [attempts, setAttempts] = useState<number>(0)

  const handleChange=(event:FormEvent)=>{
    event.preventDefault()
  }

  const checkGuess = (): void => {
    const userGuess = Number(guess)

    if (!userGuess || userGuess < 1 || userGuess > 10) {
      setMessage("Enter a number between 1 and 10")
      return
    }

    setAttempts(prev => prev + 1)

    if (userGuess === randomNumber) {
      setMessage(`🎉 Correct! You guessed it in ${attempts + 1} attempts`)
    } else if (userGuess > randomNumber) {
      setMessage("📉 Too high!")
    } else {
      setMessage("📈 Too low!")
    }
  }

  const resetGame = (): void => {
    setRandomNumber(generateRandomNumber(10))
    setGuess("")
    setAttempts(0)
    setMessage("Guess a number between 1 and 10")
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Guess the Number</h1>
      <form action="" className="flex gap-2" onSubmit={handleChange}  >
      <input
        type="text"
        value={guess}
        
        
        maxLength={2}
        max={10}
        required
        onChange={(e) => setGuess(e.target.value)}
        className="
    px-4 py-2 
    rounded 
    bg-white 
    text-black 
    text-lg
    border-2 border-gray-400
    focus:border-green-500
    outline-none
    focus:outline-red-500
  "
        placeholder="Enter number"
      />

      <button
        onClick={checkGuess}
        className="px-6 py-2 bg-green-600 rounded hover:bg-green-700"
      >
        Check
      </button>
      </form>

      <p className="text-xl">{message}</p>
      <p className="text-lg">Attempts: {attempts}</p>

      <button
        onClick={resetGame}
        className="px-6 py-2 bg-blue-600 rounded hover:bg-blue-700"
      >
        Reset Game
      </button>
    </div>
  )
}

export default Page
