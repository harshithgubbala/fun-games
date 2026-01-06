"use client";

import { useEffect, useState } from "react";

type Player = "X" | "O" | "";

const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function Page() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(""));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");

  /* ---------------- HELPERS ---------------- */

  const checkWinner = (b: Player[], p: Player) =>
    WIN_PATTERNS.some(
      ([a, b1, c]) => b[a] === p && b[b1] === p && b[c] === p
    );

  const checkDraw = (b: Player[]) => b.every((cell) => cell !== "");

  /* ---------------- CORE MOVE LOGIC ---------------- */

  function makeMove(index: number, player: Player) {
    if (board[index] || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);

    if (checkWinner(newBoard, player)) {
      setMessage(`${player} wins!`);
      setGameOver(true);
      return;
    }

    if (checkDraw(newBoard)) {
      setMessage("It's a draw!");
      setGameOver(true);
      return;
    }

    setCurrentPlayer(player === "X" ? "O" : "X");
  }

  /* ---------------- HUMAN ---------------- */

  function handleClick(index: number) {
    if (currentPlayer !== "X") return;
    makeMove(index, "X");
  }

  /* ---------------- AI ---------------- */

  useEffect(() => {
    if (currentPlayer === "O" && !gameOver) {
      const t = setTimeout(() => {
        const move = getBestMove([...board]);
        if (move !== -1) makeMove(move, "O");
      }, 400);

      return () => clearTimeout(t);
    }
  }, [currentPlayer]);

  /* ---------------- MINIMAX ---------------- */

  function getBestMove(b: Player[]) {
    let best = -Infinity;
    let move = -1;

    b.forEach((cell, i) => {
      if (cell === "") {
        b[i] = "O";
        const score = minimax(b, 0, false);
        b[i] = "";
        if (score > best) {
          best = score;
          move = i;
        }
      }
    });

    return move;
  }

  function minimax(b: Player[], depth: number, isMax: boolean): number {
    if (checkWinner(b, "O")) return 10 - depth;
    if (checkWinner(b, "X")) return depth - 10;
    if (checkDraw(b)) return 0;

    let best = isMax ? -Infinity : Infinity;

    b.forEach((cell, i) => {
      if (cell === "") {
        b[i] = isMax ? "O" : "X";
        const score = minimax(b, depth + 1, !isMax);
        b[i] = "";
        best = isMax ? Math.max(best, score) : Math.min(best, score);
      }
    });

    return best;
  }

  /* ---------------- RESET ---------------- */

  function resetGame() {
    setBoard(Array(9).fill(""));
    setCurrentPlayer("X");
    setGameOver(false);
    setMessage("");
  }

  /* ---------------- UI ---------------- */

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">Tic Tac Toe</h1>

      <div className="grid grid-cols-3 gap-2 bg-gray-700 p-4 rounded-lg">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="w-24 h-24 bg-gray-300 text-black text-4xl font-bold hover:bg-gray-400"
          >
            {cell}
          </button>
        ))}
      </div>

      <p className="text-xl mt-4">{message}</p>

      <button
        onClick={resetGame}
        className="mt-4 px-6 py-2 bg-blue-600 rounded hover:bg-blue-700"
      >
        Reset
      </button>
    </main>
  );
}
