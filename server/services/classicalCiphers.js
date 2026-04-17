const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

const morseMap = {
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
}

const reverseMorseMap = Object.fromEntries(
  Object.entries(morseMap).map(([key, value]) => [value, key]),
)

function normalizeLetters(text) {
  return text.toUpperCase().replace(/[^A-Z]/g, '')
}

function shiftCharacter(character, shift) {
  const base = character >= 'a' && character <= 'z' ? 97 : 65
  const offset = character.charCodeAt(0) - base
  const shifted = (offset + shift + 26) % 26
  return String.fromCharCode(base + shifted)
}

export function caesarCipher(input, shift = 3, mode = 'encrypt') {
  const normalizedShift = Number(shift) || 0
  const appliedShift = mode === 'decrypt' ? -normalizedShift : normalizedShift

  const result = Array.from(input).map((character) => {
    if (/[a-z]/i.test(character)) {
      return shiftCharacter(character, appliedShift)
    }
    return character
  }).join('')

  return {
    result,
    explanation: `Each letter is shifted by ${normalizedShift} positions in the alphabet.`,
    steps: [
      {
        title: 'Shift Rule',
        detail: `Mode: ${mode}. Alphabetic characters move by ${appliedShift} positions while punctuation stays unchanged.`,
      },
    ],
  }
}

function buildSubstitutionAlphabet(customAlphabet = '') {
  const cleaned = normalizeLetters(customAlphabet)
  const seen = new Set()
  const letters = []

  for (const character of cleaned) {
    if (!seen.has(character)) {
      seen.add(character)
      letters.push(character)
    }
  }

  for (const character of alphabet) {
    if (!seen.has(character)) {
      seen.add(character)
      letters.push(character)
    }
  }

  return letters.join('')
}

export function monoalphabeticCipher(input, substitutionMap = '', mode = 'encrypt') {
  const mappingAlphabet = buildSubstitutionAlphabet(substitutionMap || 'QWERTYUIOPASDFGHJKLZXCVBNM')
  const encMap = Object.fromEntries(alphabet.split('').map((char, index) => [char, mappingAlphabet[index]]))
  const decMap = Object.fromEntries(Object.entries(encMap).map(([plain, cipher]) => [cipher, plain]))

  const result = normalizeLetters(input)
    .split('')
    .map((character) => (mode === 'encrypt' ? encMap[character] : decMap[character] || character))
    .join('')

  return {
    result,
    explanation: 'Every plaintext letter is replaced using a fixed substitution alphabet.',
    mappingTable: alphabet.split('').map((plain, index) => ({
      plain,
      cipher: mappingAlphabet[index],
    })),
    steps: [
      {
        title: 'Substitution Alphabet',
        detail: `${alphabet} -> ${mappingAlphabet}`,
      },
    ],
  }
}

export function vigenereCipher(input, keyword = 'LEMON', mode = 'encrypt') {
  const cleanText = input
  const key = normalizeLetters(keyword) || 'A'
  let keyIndex = 0

  const result = Array.from(cleanText).map((character) => {
    if (!/[a-z]/i.test(character)) {
      return character
    }

    const keyShift = key.charCodeAt(keyIndex % key.length) - 65
    keyIndex += 1
    const direction = mode === 'decrypt' ? -keyShift : keyShift
    return shiftCharacter(character, direction)
  }).join('')

  return {
    result,
    explanation: `The keyword "${key}" drives a repeating sequence of shifts.`,
    steps: [
      {
        title: 'Keyword Expansion',
        detail: `Keyword used repeatedly: ${key}`,
      },
    ],
  }
}

function buildPlayfairMatrix(keyword = 'MONARCHY') {
  const cleanedKeyword = normalizeLetters(keyword).replace(/J/g, 'I')
  const sequence = `${cleanedKeyword}${alphabet.replace('J', '')}`
  const seen = new Set()
  const letters = []

  for (const character of sequence) {
    const normalized = character === 'J' ? 'I' : character
    if (!seen.has(normalized)) {
      seen.add(normalized)
      letters.push(normalized)
    }
  }

  const matrix = []
  for (let index = 0; index < 25; index += 5) {
    matrix.push(letters.slice(index, index + 5))
  }

  const positions = {}
  matrix.forEach((row, rowIndex) => {
    row.forEach((character, columnIndex) => {
      positions[character] = { row: rowIndex, col: columnIndex }
    })
  })

  return { matrix, positions }
}

function preparePlayfairDigraphs(text, mode = 'encrypt') {
  const cleaned = normalizeLetters(text).replace(/J/g, 'I')
  const digraphs = []

  if (mode === 'decrypt') {
    for (let index = 0; index < cleaned.length; index += 2) {
      digraphs.push((cleaned[index] || 'X') + (cleaned[index + 1] || 'X'))
    }
    return digraphs
  }

  let index = 0
  while (index < cleaned.length) {
    const first = cleaned[index]
    const second = cleaned[index + 1]

    if (!second) {
      digraphs.push(first + 'X')
      index += 1
    } else if (first === second) {
      digraphs.push(first + 'X')
      index += 1
    } else {
      digraphs.push(first + second)
      index += 2
    }
  }

  return digraphs
}

export function playfairCipher(input, keyword = 'MONARCHY', mode = 'encrypt') {
  const { matrix, positions } = buildPlayfairMatrix(keyword)
  const digraphs = preparePlayfairDigraphs(input, mode)

  const result = digraphs.map((pair) => {
    const [first, second] = pair.split('')
    const firstPos = positions[first]
    const secondPos = positions[second]

    if (firstPos.row === secondPos.row) {
      const delta = mode === 'encrypt' ? 1 : 4
      return (
        matrix[firstPos.row][(firstPos.col + delta) % 5] +
        matrix[secondPos.row][(secondPos.col + delta) % 5]
      )
    }

    if (firstPos.col === secondPos.col) {
      const delta = mode === 'encrypt' ? 1 : 4
      return (
        matrix[(firstPos.row + delta) % 5][firstPos.col] +
        matrix[(secondPos.row + delta) % 5][secondPos.col]
      )
    }

    return matrix[firstPos.row][secondPos.col] + matrix[secondPos.row][firstPos.col]
  }).join('')

  return {
    result,
    explanation: 'Pairs of letters are transformed using the Playfair rectangle, row, and column rules.',
    matrix,
    steps: digraphs.map((pair) => ({
      title: `Digraph ${pair}`,
      detail: `Processed using the Playfair ${mode} rules.`,
    })),
  }
}

const homophonicAlphabet = {
  A: ['01', '02', '03'],
  B: ['04', '05'],
  C: ['06', '07'],
  D: ['08', '09', '10'],
  E: ['11', '12', '13', '14'],
  F: ['15', '16'],
  G: ['17', '18'],
  H: ['19', '20'],
  I: ['21', '22', '23'],
  J: ['24'],
  K: ['25'],
  L: ['26', '27'],
  M: ['28', '29'],
  N: ['30', '31', '32'],
  O: ['33', '34', '35'],
  P: ['36', '37'],
  Q: ['38'],
  R: ['39', '40', '41'],
  S: ['42', '43', '44'],
  T: ['45', '46', '47'],
  U: ['48', '49'],
  V: ['50'],
  W: ['51', '52'],
  X: ['53'],
  Y: ['54', '55'],
  Z: ['56'],
}

const homophonicReverse = Object.fromEntries(
  Object.entries(homophonicAlphabet).flatMap(([character, codes]) =>
    codes.map((code) => [code, character]),
  ),
)

export function homophonicCipher(input, seed = 7, mode = 'encrypt') {
  if (mode === 'decrypt') {
    const tokens = input.trim().split(/\s+/).filter(Boolean)
    const result = tokens.map((token) => homophonicReverse[token] || '?').join('')
    return {
      result,
      explanation: 'Each symbol token is translated back through the reverse homophonic table.',
      mappingTable: homophonicAlphabet,
    }
  }

  const cleanText = normalizeLetters(input)
  const result = cleanText.split('').map((character, index) => {
    const options = homophonicAlphabet[character]
    const choice = (index + Number(seed || 0)) % options.length
    return options[choice]
  }).join(' ')

  return {
    result,
    explanation: 'Common letters get multiple possible symbols, which helps flatten simple frequency patterns.',
    mappingTable: homophonicAlphabet,
  }
}

function chunkText(text, size) {
  const chunks = []
  for (let index = 0; index < text.length; index += size) {
    chunks.push(text.slice(index, index + size))
  }
  return chunks
}

export function polygramCipher(input, keyword = 'BLOCK', blockSize = 2, mode = 'encrypt') {
  const size = Math.max(2, Number(blockSize) || 2)
  const cleanText = normalizeLetters(input)
  const padded = cleanText.padEnd(Math.ceil(cleanText.length / size) * size, 'X')
  const blocks = chunkText(padded, size)
  const key = normalizeLetters(keyword) || 'A'

  const result = blocks.map((block, blockIndex) =>
    block
      .split('')
      .map((character, charIndex) => {
        const shift = key.charCodeAt((blockIndex + charIndex) % key.length) - 65
        const amount = mode === 'decrypt' ? -shift : shift
        return shiftCharacter(character, amount)
      })
      .join(''),
  ).join(' ')

  return {
    result,
    explanation: 'This demo encrypts multi-letter blocks so the substitution works on groups instead of isolated characters.',
    steps: blocks.map((block, index) => ({
      title: `Block ${index + 1}`,
      detail: `${block} processed using rolling keyword shifts from "${key}".`,
    })),
  }
}

function keyedAlphabet(keyword = 'MORSE') {
  const cleaned = buildSubstitutionAlphabet(keyword)
  return cleaned
}

function buildFractionatedLookup(keyword) {
  const triads = []
  for (const first of ['.', '-', 'x']) {
    for (const second of ['.', '-', 'x']) {
      for (const third of ['.', '-', 'x']) {
        triads.push(`${first}${second}${third}`)
      }
    }
  }

  const alphabetKey = keyedAlphabet(keyword)
  const enc = {}
  const dec = {}

  triads.forEach((triad, index) => {
    const mapped = alphabetKey[index] || '#'
    enc[triad] = mapped
    dec[mapped] = triad
  })

  return { enc, dec }
}

export function fractionatedMorseCipher(input, keyword = 'MORSE', mode = 'encrypt') {
  const { enc, dec } = buildFractionatedLookup(keyword)

  if (mode === 'decrypt') {
    const morse = normalizeLetters(input)
      .split('')
      .map((character) => dec[character] || '')
      .join('')
      .replace(/x+$/g, '')

    const letters = morse
      .split('x')
      .filter(Boolean)
      .map((symbol) => reverseMorseMap[symbol] || '?')
      .join('')

    return {
      result: letters,
      explanation: 'Cipher letters are expanded back into Morse trigrams and then translated to plaintext.',
    }
  }

  const morse = normalizeLetters(input)
    .split('')
    .map((character) => morseMap[character] || '')
    .filter(Boolean)
    .join('x')

  const padded = morse.padEnd(Math.ceil(morse.length / 3) * 3, 'x')
  const triads = chunkText(padded, 3)
  const result = triads.map((triad) => enc[triad]).join('')

  return {
    result,
    explanation: 'Plaintext is converted to Morse, grouped into trigrams, then substituted through a keyed alphabet.',
    steps: [
      { title: 'Morse Stage', detail: morse || '(empty)' },
      { title: 'Fractionated Triads', detail: triads.join(' | ') || '(none)' },
    ],
  }
}

function railPattern(length, rails) {
  const pattern = []
  let rail = 0
  let direction = 1

  for (let index = 0; index < length; index += 1) {
    pattern.push(rail)
    rail += direction
    if (rail === rails - 1 || rail === 0) {
      direction *= rail === 0 ? 1 : -1
    }
  }

  return pattern
}

export function railFenceCipher(input, rails = 3, mode = 'encrypt') {
  const railCount = Math.max(2, Number(rails) || 3)

  if (mode === 'encrypt') {
    const pattern = railPattern(input.length, railCount)
    const rows = Array.from({ length: railCount }, () => [])
    input.split('').forEach((character, index) => {
      rows[pattern[index]].push(character)
    })

    return {
      result: rows.flat().join(''),
      explanation: 'Characters travel in a zigzag across rails and are read row by row.',
      steps: rows.map((row, index) => ({
        title: `Rail ${index + 1}`,
        detail: row.join(''),
      })),
    }
  }

  const pattern = railPattern(input.length, railCount)
  const counts = Array.from({ length: railCount }, () => 0)
  pattern.forEach((rail) => {
    counts[rail] += 1
  })

  const railsContent = []
  let cursor = 0
  counts.forEach((count) => {
    railsContent.push(input.slice(cursor, cursor + count).split(''))
    cursor += count
  })

  const result = pattern.map((rail) => railsContent[rail].shift()).join('')

  return {
    result,
    explanation: 'The zigzag pattern is rebuilt so characters can be read back in their original order.',
    steps: railsContent.map((_, index) => ({
      title: `Rail ${index + 1}`,
      detail: `Length ${counts[index]}`,
    })),
  }
}

function keywordOrder(keyword) {
  return normalizeLetters(keyword)
    .split('')
    .map((character, index) => ({ character, index }))
    .sort((left, right) =>
      left.character.localeCompare(right.character) || left.index - right.index,
    )
}

export function columnarTranspositionCipher(input, keyword = 'CIPHER', mode = 'encrypt') {
  const cleanKey = normalizeLetters(keyword) || 'KEY'
  const order = keywordOrder(cleanKey)
  const columns = cleanKey.length

  if (mode === 'encrypt') {
    const padded = input.padEnd(Math.ceil(input.length / columns) * columns, 'X')
    const rows = chunkText(padded, columns)
    const result = order
      .map(({ index }) => rows.map((row) => row[index] || '').join(''))
      .join('')

    return {
      result,
      explanation: 'Text is written row-wise, then columns are read according to the alphabetical keyword order.',
      steps: rows.map((row, index) => ({
        title: `Row ${index + 1}`,
        detail: row,
      })),
    }
  }

  const rowsCount = Math.ceil(input.length / columns)
  const columnLength = rowsCount
  const columnStrings = {}
  let cursor = 0

  order.forEach(({ index }) => {
    columnStrings[index] = input.slice(cursor, cursor + columnLength).split('')
    cursor += columnLength
  })

  let result = ''
  for (let rowIndex = 0; rowIndex < rowsCount; rowIndex += 1) {
    for (let columnIndex = 0; columnIndex < columns; columnIndex += 1) {
      result += columnStrings[columnIndex]?.[rowIndex] || ''
    }
  }

  return {
    result: result.replace(/X+$/g, ''),
    explanation: 'Columns are reconstructed from keyword order, then read row-wise to recover the message.',
    steps: order.map(({ character, index }) => ({
      title: `Column ${character}`,
      detail: (columnStrings[index] || []).join(''),
    })),
  }
}

