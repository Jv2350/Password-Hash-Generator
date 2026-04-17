import crypto from 'node:crypto'

function deriveKey(secret, length) {
  return crypto.scryptSync(secret || 'default-secret', 'cryptography-learning-app', length)
}

function bufferToBase64(buffer) {
  return Buffer.from(buffer).toString('base64')
}

function base64ToBuffer(value) {
  return Buffer.from(value || '', 'base64')
}

export function aesCipher(input, secretKey, mode = 'encrypt') {
  const key = deriveKey(secretKey, 32)

  if (mode === 'decrypt') {
    const payload = JSON.parse(input)
    const iv = Buffer.from(payload.iv, 'hex')
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv)
    const decrypted = Buffer.concat([
      decipher.update(base64ToBuffer(payload.ciphertext)),
      decipher.final(),
    ])

    return {
      result: decrypted.toString('utf8'),
      explanation: 'AES decrypts the ciphertext using the same secret key and IV.',
      details: { iv: payload.iv, algorithm: 'aes-256-cbc' },
    }
  }

  const iv = crypto.randomBytes(16)
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv)
  const encrypted = Buffer.concat([cipher.update(input, 'utf8'), cipher.final()])
  const payload = {
    algorithm: 'aes-256-cbc',
    iv: iv.toString('hex'),
    ciphertext: bufferToBase64(encrypted),
  }

  return {
    result: JSON.stringify(payload, null, 2),
    explanation: 'AES uses a shared secret key plus a random IV to protect the plaintext.',
    details: payload,
  }
}

export function desCipher(input, secretKey, mode = 'encrypt') {
  const key = deriveKey(secretKey, 24)

  if (mode === 'decrypt') {
    const payload = JSON.parse(input)
    const iv = Buffer.from(payload.iv, 'hex')
    const decipher = crypto.createDecipheriv('des-ede3-cbc', key, iv)
    const decrypted = Buffer.concat([
      decipher.update(base64ToBuffer(payload.ciphertext)),
      decipher.final(),
    ])

    return {
      result: decrypted.toString('utf8'),
      explanation: 'This demo uses a DES-family compatible mode to show why older ciphers are now considered legacy.',
      details: { iv: payload.iv, algorithm: 'des-ede3-cbc' },
    }
  }

  const iv = crypto.randomBytes(8)
  const cipher = crypto.createCipheriv('des-ede3-cbc', key, iv)
  const encrypted = Buffer.concat([cipher.update(input, 'utf8'), cipher.final()])
  const payload = {
    algorithm: 'des-ede3-cbc',
    iv: iv.toString('hex'),
    ciphertext: bufferToBase64(encrypted),
  }

  return {
    result: JSON.stringify(payload, null, 2),
    explanation: 'Included as a legacy comparison point. DES-era designs are no longer recommended for new systems.',
    details: payload,
  }
}

export function chachaCipher(input, secretKey, mode = 'encrypt') {
  const key = deriveKey(secretKey, 32)

  if (mode === 'decrypt') {
    const payload = JSON.parse(input)
    const decipher = crypto.createDecipheriv(
      'chacha20-poly1305',
      key,
      Buffer.from(payload.nonce, 'hex'),
      { authTagLength: 16 },
    )
    decipher.setAuthTag(Buffer.from(payload.authTag, 'hex'))

    const decrypted = Buffer.concat([
      decipher.update(base64ToBuffer(payload.ciphertext)),
      decipher.final(),
    ])

    return {
      result: decrypted.toString('utf8'),
      explanation: 'ChaCha20 decrypts a byte stream using the same key, nonce, and authentication tag.',
      details: payload,
    }
  }

  const nonce = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('chacha20-poly1305', key, nonce, {
    authTagLength: 16,
  })
  const encrypted = Buffer.concat([cipher.update(input, 'utf8'), cipher.final()])
  const payload = {
    algorithm: 'chacha20-poly1305',
    nonce: nonce.toString('hex'),
    authTag: cipher.getAuthTag().toString('hex'),
    ciphertext: bufferToBase64(encrypted),
  }

  return {
    result: JSON.stringify(payload, null, 2),
    explanation: 'ChaCha20-Poly1305 generates a keystream with a nonce and adds integrity protection via Poly1305.',
    details: payload,
  }
}

export function rsaCipher(input, options = {}, mode = 'encrypt') {
  if (mode === 'decrypt') {
    const decrypted = crypto.privateDecrypt(
      {
        key: options.privateKey,
        oaepHash: 'sha256',
      },
      base64ToBuffer(input),
    )

    return {
      result: decrypted.toString('utf8'),
      explanation: 'RSA decryption uses the private key that pairs with the public key used during encryption.',
    }
  }

  let publicKey = options.publicKey
  let privateKey = options.privateKey

  if (!publicKey || !privateKey) {
    const generated = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    })

    publicKey = generated.publicKey
    privateKey = generated.privateKey
  }

  const encrypted = crypto.publicEncrypt(
    {
      key: publicKey,
      oaepHash: 'sha256',
    },
    Buffer.from(input, 'utf8'),
  )

  return {
    result: encrypted.toString('base64'),
    explanation: 'RSA encrypts with the public key so only the matching private key can decrypt.',
    details: {
      publicKey,
      privateKey,
      modulusLength: 2048,
    },
  }
}

export function blockCipherDemo(input, secretKey, mode = 'encrypt') {
  const response = aesCipher(input, secretKey, mode)
  const blocks = []

  if (mode === 'encrypt') {
    const plaintextBuffer = Buffer.from(input, 'utf8')
    for (let index = 0; index < plaintextBuffer.length; index += 16) {
      blocks.push(plaintextBuffer.slice(index, index + 16).toString('hex'))
    }
  }

  return {
    ...response,
    explanation: `${response.explanation} This demo also shows how plaintext is grouped into 16-byte blocks before encryption.`,
    steps: blocks.map((block, index) => ({
      title: `Plaintext Block ${index + 1}`,
      detail: block,
    })),
  }
}

export function streamCipherDemo(input, secretKey, mode = 'encrypt') {
  const response = chachaCipher(input, secretKey, mode)
  return {
    ...response,
    explanation: `${response.explanation} The cipher operates like a keystream over the message bytes.`,
  }
}

