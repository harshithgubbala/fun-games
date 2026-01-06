'use client'

import { useState } from "react"

type Choice = "STONE" | "PAPER" | "SCISSORS" | ""

interface GameChoice {
  name: Exclude<Choice, "">
  icon: string
}

/* ---------- PURE HELPER ---------- */
const getRandomChoice = (choices: GameChoice[]): Exclude<Choice, ""> => {
  const index = Math.floor(Math.random() * choices.length)
  return choices[index].name
}

const Page = () => {
  const [userChoice, setUserChoice] = useState<Choice>("")
  const [computerChoice, setComputerChoice] = useState<Choice>("")
  const [result, setResult] = useState<string>("Make your move")

  const [wins, setWins] = useState<number>(0)
  const [losses, setLosses] = useState<number>(0)
  const [draws, setDraws] = useState<number>(0)

  const choices: GameChoice[] = [
    { name: "STONE", icon: "🪨" },
    { name: "PAPER", icon: "📄" },
    { name: "SCISSORS", icon: "✂️" },
  ]

  const playGame = (choice: Exclude<Choice, "">): void => {
    const computer = getRandomChoice(choices)

    setUserChoice(choice)
    setComputerChoice(computer)

    if (choice === computer) {
      setResult("Draw 🤝")
      setDraws(prev => prev + 1)
    } else if (
      (choice === "STONE" && computer === "SCISSORS") ||
      (choice === "PAPER" && computer === "STONE") ||
      (choice === "SCISSORS" && computer === "PAPER")
    ) {
      setResult("You Win 🎉")
      setWins(prev => prev + 1)
    } else {
      setResult("Computer Wins 💻")
      setLosses(prev => prev + 1)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-bold animate-pulse">
        Stone Paper Scissors
      </h1>

      {/* Scoreboard */}
      <div className="flex gap-6 text-xl">
        <span className="text-green-400">Wins: {wins}</span>
        <span className="text-red-400">Losses: {losses}</span>
        <span className="text-yellow-400">Draws: {draws}</span>
      </div>

      {/* Buttons */}
      <div className="flex gap-6">
        {choices.map((c) => (
          <button
            key={c.name}
            onClick={() => playGame(c.name)}
            className="w-24 h-24 text-4xl bg-gray-300 text-black rounded-xl
                       hover:scale-110 transition-transform duration-300
                       active:scale-95 shadow-lg"
          >
            {c.icon}
          </button>
        ))}
      </div>

      {/* Result */}
      <div className="text-center space-y-2">
        <p className="text-xl">👤 You: {userChoice}</p>
        <p className="text-xl">💻 Computer: {computerChoice}</p>
        <p className="text-3xl font-bold animate-bounce">
          {result}
        </p>
      </div>
    </div>
  )
}

export default Page
