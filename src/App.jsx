
import React, { useRef, useState } from 'react'

function App() {
  const inputRef = useRef(null)
  const lastClickRef = useRef(null)

  const [nameMessage, setNameMessage] = useState("")
  const [timeMessage, setTimeMessage] = useState("")

  function handleReadInput() {
    const input = inputRef.current
    const name = input.value.trim()

    input.focus()
    setNameMessage(name ? `Salom, ${name}!` : "Ismingizni yozing.")
  }

  function handleSaveTime() {
    const now = new Date()
    const previous = lastClickRef.current

    if (previous === null) {
      setTimeMessage(`Birinchi bosish — ${now.toLocaleString("uz-UZ")}`)
    } else {
      const seconds = Math.floor(
        (now.getTime() - previous.getTime()) / 1000
      )

      setTimeMessage(
        `Oldingi bosish — ${previous.toLocaleString("uz-UZ")}. ${seconds} soniya o'tdi.`
      )
    }

    lastClickRef.current = now
  }

  return (
    <main className="min-h-screen bg-[#080b16] text-white px-5 py-12 flex items-center justify-center">

      <div className="max-w-5xl w-full">

        <header className="text-center mb-14">
          <div className="inline-block bg-blue-500/10 border border-blue-400/20 text-blue-400 px-5 py-2 rounded-full text-sm mb-6">
            ✨ React Learning Project
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            My <span className="text-blue-500">useRef</span> Project
          </h1>

          <p className="text-gray-400 mt-5">
            Explore React Hooks with interactive examples
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-7">

          {/* FIRST CARD */}

          <section className="bg-[#111827] border border-white/10 rounded-[28px] p-7 md:p-9 hover:border-blue-500/50 transition duration-300">

            <div className="flex justify-between items-center mb-8">
              <div className="w-14 h-14 bg-blue-500/15 rounded-2xl flex items-center justify-center text-3xl">
                👤
              </div>

              <span className="text-xs text-blue-400 bg-blue-500/10 px-4 py-2 rounded-full">
                TASK 01
              </span>
            </div>

            <h2 className="text-2xl font-bold mb-3">
              User Information
            </h2>

            <p className="text-gray-400 text-sm leading-6 mb-8">
              Enter your name and see how useRef controls an input element.
            </p>

            <label className="text-sm text-gray-300 block mb-3">
              Your Name
            </label>

            <input
              ref={inputRef}
              type="text"
              placeholder="Enter your name..."
              className="w-full bg-[#080b16] border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500 transition"
            />

            <button
              onClick={handleReadInput}
              className="w-full mt-5 bg-blue-600 hover:bg-blue-500 rounded-xl py-4 font-bold transition active:scale-95"
            >
              Read My Name →
            </button>

            {nameMessage && (
              <div className="mt-5 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-blue-300">
                {nameMessage}
              </div>
            )}

          </section>

          {/* SECOND CARD */}

          <section className="bg-[#111827] border border-white/10 rounded-[28px] p-7 md:p-9 hover:border-purple-500/50 transition duration-300">

            <div className="flex justify-between items-center mb-8">
              <div className="w-14 h-14 bg-purple-500/15 rounded-2xl flex items-center justify-center text-3xl">
                ⏰
              </div>

              <span className="text-xs text-purple-400 bg-purple-500/10 px-4 py-2 rounded-full">
                TASK 02
              </span>
            </div>

            <h2 className="text-2xl font-bold mb-3">
              Click Time Tracker
            </h2>

            <p className="text-gray-400 text-sm leading-6 mb-8">
              Save your last click time and calculate the difference.
            </p>

            <div className="bg-[#080b16] border border-gray-700 rounded-xl p-5 mb-5">
              <p className="text-gray-500 text-sm mb-2">
                Tracker Status
              </p>

              <h3 className="text-xl font-bold text-purple-400">
                {timeMessage ? "Active ✓" : "Waiting..."}
              </h3>
            </div>

            <button
              onClick={handleSaveTime}
              className="w-full bg-purple-600 hover:bg-purple-500 rounded-xl py-4 font-bold transition active:scale-95"
            >
              Save Current Time →
            </button>

            {timeMessage && (
              <div className="mt-5 bg-purple-500/10 border border-purple-500/20 rounded-xl p-4 text-purple-300 text-sm leading-6">
                {timeMessage}
              </div>
            )}

          </section>

        </div>

        <footer className="text-center mt-14 border-t border-white/10 pt-7">
          <p className="text-gray-500 text-sm">
            Made with React + Tailwind CSS
          </p>

          <p className="text-blue-400 font-semibold mt-2">
            useRef Homework Project
          </p>
        </footer>

      </div>
    </main>
  )
}

export default App
