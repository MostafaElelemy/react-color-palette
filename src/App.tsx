import React, { useEffect, useState } from 'react'
import { ColorBox } from './components/ColorBox'

const PALETTE_STORAGE_KEY = 'color-palette'

function generateRandomHexColor(): string {
  const hexChars = '0123456789ABCDEF'
  let color = '#'
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * 16)
    color += hexChars[randomIndex]
  }
  return color
}

function generatePalette(count: number): string[] {
  return Array.from({ length: count }, () => generateRandomHexColor())
}

const App: React.FC = () => {
  const [colors, setColors] = useState<string[]>([])

  useEffect(() => {
    const saved = window.localStorage.getItem(PALETTE_STORAGE_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as string[]
        if (Array.isArray(parsed) && parsed.length === 5) {
          setColors(parsed)
          return
        }
      } catch {
        // ignore parse errors and generate a fresh palette
      }
    }
    const initial = generatePalette(5)
    setColors(initial)
    window.localStorage.setItem(PALETTE_STORAGE_KEY, JSON.stringify(initial))
  }, [])

  const handleGenerate = () => {
    const newColors = generatePalette(5)
    setColors(newColors)
    window.localStorage.setItem(PALETTE_STORAGE_KEY, JSON.stringify(newColors))
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Color Palette Generator</h1>
        <p className="app-subtitle">
          Click the button to generate a new palette. Click any color to copy its HEX code.
        </p>
        <button className="generate-button" onClick={handleGenerate}>
          Generate Colors
        </button>
      </header>

      <main>
        <div className="palette">
          {colors.map((color) => (
            <ColorBox key={color} color={color} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App