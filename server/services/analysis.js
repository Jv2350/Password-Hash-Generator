import { caesarCipher } from './classicalCiphers.js'

export function frequencyAnalysis(text) {
  const letters = text.toUpperCase().replace(/[^A-Z]/g, '')
  const counts = {}

  for (const character of letters) {
    counts[character] = (counts[character] || 0) + 1
  }

  return Object.entries(counts)
    .map(([letter, count]) => ({
      letter,
      count,
      percentage: Number(((count / (letters.length || 1)) * 100).toFixed(1)),
    }))
    .sort((left, right) => right.count - left.count)
}

export function bruteForceCaesar(text) {
  return Array.from({ length: 25 }, (_, index) => {
    const shift = index + 1
    return {
      shift,
      guess: caesarCipher(text, shift, 'decrypt').result,
    }
  })
}

