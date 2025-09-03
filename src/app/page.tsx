"use client";
import { useState } from "react";

export default function Home() {
  const [guess, setGuess] = useState<number | "">("");
  const [result, setResult] = useState<string>("");

  const handleGuess = async () => {

    const userNum = Number(guess);

    if (!guess || isNaN(userNum) || userNum < 1 || userNum > 10) {
      setResult("Invalid Input. Please enter a number between 1 and 10.");
      return;
    }
    const res = await fetch("/api/guess", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userGuess: Number(guess) }),
    });

    const data = await res.json();
    setResult(`Your guess: ${guess} | Number: ${data.randomNumber} | ${data.message}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-200 to-blue-200 p-4">
      <h1 className="text-3xl md:text-5xl font-bold mb-8 text-gray-800">
        🎲 NumGy - Guess the Number
      </h1>

      <div className="flex flex-col items-center gap-4 w-full max-w-sm">
        {/* Input */}
        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(Number(e.target.value))}
          min={1}
          max={10}
          placeholder="Guess a number 1-10"
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none placeholder-gray-500 text-gray-700 transition duration-300"
        />

        {/* Button */}
        <button
          onClick={handleGuess}
          className="w-full px-6 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:from-blue-500 hover:to-green-400 hover:scale-105 transform transition duration-300 ease-in-out"
        >
          Guess
        </button>

        {/* Result */}
        {result && (
          <p className="mt-4 text-lg font-medium text-gray-800 bg-white bg-opacity-50 px-4 py-2 rounded-lg shadow-inner w-full text-center">
            {result}
          </p>
        )}
      </div>
    </div>
  );
}
