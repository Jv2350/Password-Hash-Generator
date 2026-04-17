import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import argon2 from 'argon2'

function sha256Digest(password, salt = '') {
  return crypto.createHash('sha256').update(`${salt}${password}`).digest('hex')
}

export async function hashValue(algorithmId, value, options = {}) {
  if (algorithmId === 'sha256') {
    const salt = options.salt || crypto.randomBytes(8).toString('hex')
    const digest = sha256Digest(value, salt)
    return {
      result: JSON.stringify({ salt, digest }, null, 2),
      explanation: 'SHA-256 is fast and one-way, but because it is fast it is not ideal for password storage alone.',
      details: { salt, digest },
    }
  }

  if (algorithmId === 'bcrypt') {
    const rounds = Number(options.rounds) || 10
    const digest = await bcrypt.hash(value, rounds)
    return {
      result: digest,
      explanation: `bcrypt includes a salt automatically and uses cost factor ${rounds} to slow attackers down.`,
      details: { rounds },
    }
  }

  if (algorithmId === 'scrypt') {
    const salt = options.salt || crypto.randomBytes(16).toString('hex')
    const digest = crypto.scryptSync(value, salt, 64).toString('hex')
    return {
      result: JSON.stringify({ salt, digest }, null, 2),
      explanation: 'scrypt is memory-hard, which raises the cost of large cracking attempts.',
      details: { salt, digest },
    }
  }

  if (algorithmId === 'argon2') {
    const digest = await argon2.hash(value)
    return {
      result: digest,
      explanation: 'Argon2 is a modern password hashing algorithm designed to be slow and memory-hard.',
      details: {},
    }
  }

  throw new Error(`Unsupported hash algorithm: ${algorithmId}`)
}

export async function verifyValue(algorithmId, value, storedHash) {
  if (algorithmId === 'sha256') {
    const payload = JSON.parse(storedHash)
    const candidate = sha256Digest(value, payload.salt || '')
    return {
      result: candidate === payload.digest,
      explanation: 'Verification recomputes the digest with the same salt and compares the stored value.',
    }
  }

  if (algorithmId === 'bcrypt') {
    return {
      result: await bcrypt.compare(value, storedHash),
      explanation: 'bcrypt verifies by hashing the candidate with parameters embedded in the stored hash.',
    }
  }

  if (algorithmId === 'scrypt') {
    const payload = JSON.parse(storedHash)
    const candidate = crypto.scryptSync(value, payload.salt, 64).toString('hex')
    return {
      result: candidate === payload.digest,
      explanation: 'scrypt verification derives the same key with the stored salt and compares the output.',
    }
  }

  if (algorithmId === 'argon2') {
    return {
      result: await argon2.verify(storedHash, value),
      explanation: 'Argon2 verification uses parameters encoded inside the stored hash string.',
    }
  }

  throw new Error(`Unsupported hash algorithm: ${algorithmId}`)
}

