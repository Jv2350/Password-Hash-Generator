import { algorithmMap } from '../../shared/algorithmCatalog.js'
import {
  caesarCipher,
  columnarTranspositionCipher,
  fractionatedMorseCipher,
  homophonicCipher,
  monoalphabeticCipher,
  playfairCipher,
  polygramCipher,
  railFenceCipher,
  vigenereCipher,
} from './classicalCiphers.js'
import { bruteForceCaesar, frequencyAnalysis } from './analysis.js'
import {
  aesCipher,
  blockCipherDemo,
  chachaCipher,
  desCipher,
  rsaCipher,
  streamCipherDemo,
} from './modernCrypto.js'
import { hashValue, verifyValue } from './hashing.js'

function attachLearningDetails(response, algorithmId, input) {
  return {
    ...response,
    frequencyAnalysis: frequencyAnalysis(input),
    bruteForce:
      algorithmId === 'caesar' && typeof response.result === 'string'
        ? bruteForceCaesar(response.result)
        : [],
  }
}

export async function processCryptoOperation({
  algorithmId,
  action,
  input,
  options = {},
  compareAgainst = '',
}) {
  if (!algorithmMap[algorithmId]) {
    throw new Error(`Unknown algorithm: ${algorithmId}`)
  }

  const start = process.hrtime.bigint()
  let response

  switch (algorithmId) {
    case 'caesar':
      response = caesarCipher(input, options.shift, action)
      break
    case 'monoalphabetic':
      response = monoalphabeticCipher(input, options.substitutionMap, action)
      break
    case 'vigenere':
      response = vigenereCipher(input, options.keyword, action)
      break
    case 'playfair':
      response = playfairCipher(input, options.keyword, action)
      break
    case 'homophonic':
      response = homophonicCipher(input, options.seed, action)
      break
    case 'polygram':
      response = polygramCipher(input, options.keyword, options.blockSize, action)
      break
    case 'fractionated-morse':
      response = fractionatedMorseCipher(input, options.keyword, action)
      break
    case 'rail-fence':
      response = railFenceCipher(input, options.rails, action)
      break
    case 'columnar':
      response = columnarTranspositionCipher(input, options.keyword, action)
      break
    case 'aes':
      response = aesCipher(input, options.secretKey, action)
      break
    case 'des':
      response = desCipher(input, options.secretKey, action)
      break
    case 'chacha20':
      response = chachaCipher(input, options.secretKey, action)
      break
    case 'rsa':
      response = rsaCipher(input, options, action)
      break
    case 'block-demo':
      response = blockCipherDemo(input, options.secretKey, action)
      break
    case 'stream-demo':
      response = streamCipherDemo(input, options.secretKey, action)
      break
    case 'sha256':
    case 'bcrypt':
    case 'scrypt':
    case 'argon2':
      if (action === 'verify') {
        response = await verifyValue(algorithmId, compareAgainst || input, options.storedHash || '')
      } else {
        response = await hashValue(algorithmId, input, options)
      }
      break
    default:
      throw new Error(`Algorithm not implemented: ${algorithmId}`)
  }

  const elapsedMs = Number(process.hrtime.bigint() - start) / 1_000_000
  return attachLearningDetails(
    {
      ...response,
      elapsedMs: Number(elapsedMs.toFixed(3)),
    },
    algorithmId,
    input,
  )
}

