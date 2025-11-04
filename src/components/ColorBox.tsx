import React from 'react'

export interface ColorBoxProps {
  color: string
}

function getTextColorForBackground(hexColor: string): string {
  let hex = hexColor.replace('#', '')

  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((c) => c + c)
      .join('')
  }

  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)

  const brightness = 0.299 * r + 0.587 * g + 0.114 * b

  return brightness > 150 ? '#000000' : '#FFFFFF'
}

export const ColorBox: React.FC<ColorBoxProps> = ({ color }) => {
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(color)
      alert(`Copied ${color}!`)
    } catch (error) {
      console.error('Failed to copy color', error)
      alert('Could not copy color.')
    }
  }

  const textColor = getTextColorForBackground(color)

  return (
    <button
      className="color-box"
      style={{ backgroundColor: color, color: textColor }}
      onClick={handleClick}
    >
      <span className="color-code">{color}</span>
    </button>
  )
}