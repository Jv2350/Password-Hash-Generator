import { useState } from 'react'
import bcrypt from 'bcryptjs'
import './App.css'

const starterPassword = 'MyP@ssw0rd2026'

function App() {
  const [password, setPassword] = useState(starterPassword)
  const [rounds, setRounds] = useState(10)
  const [hash, setHash] = useState('')
  const [isHashing, setIsHashing] = useState(false)
  const [error, setError] = useState('')

  const handleGenerateHash = async () => {
    if (!password.trim()) {
      setError('Enter a password first so bcrypt has something to hash.')
      setHash('')
      return
    }

    setError('')
    setIsHashing(true)

    try {
      const nextHash = await bcrypt.hash(password, rounds)
      setHash(nextHash)
    } catch {
      setError('Hash generation failed. Please try again.')
      setHash('')
    } finally {
      setIsHashing(false)
    }
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">Simple Password Hash Generator</p>
        <h1>Bcrypt turns a readable password into a safer stored value.</h1>
        <p className="intro">
          Type any password, generate a bcrypt hash, and compare the plain text
          version with the one-way hashed result used in secure storage.
        </p>

        <div className="workspace">
          <label className="field">
            <span>Password Input</span>
            <input
              type="text"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter a password"
            />
          </label>

          <label className="field">
            <span>Bcrypt Cost Factor: {rounds}</span>
            <input
              type="range"
              min="8"
              max="14"
              value={rounds}
              onChange={(event) => setRounds(Number(event.target.value))}
            />
          </label>

          <button
            className="hash-button"
            type="button"
            onClick={handleGenerateHash}
            disabled={isHashing}
          >
            {isHashing ? 'Generating...' : 'Generate Hash'}
          </button>

          {error ? <p className="status error">{error}</p> : null}
          {!error && hash ? (
            <p className="status success">
              Hash created. Notice how the stored value looks nothing like the
              original password.
            </p>
          ) : null}
        </div>
      </section>

      <section className="comparison-grid" aria-label="Plain text and hash comparison">
        <article className="card">
          <div className="card-label">Plain Text Password</div>
          <pre>{password || 'Nothing entered yet.'}</pre>
        </article>

        <article className="card hash-card">
          <div className="card-label">Bcrypt Hash Output</div>
          <pre>{hash || 'Generate a hash to see the protected version.'}</pre>
        </article>
      </section>

      <section className="concept-panel">
        <article>
          <h2>Why this matters</h2>
          <p>
            Databases should store hashes, not raw passwords. If a breach
            happens, attackers should not be able to read everyone&apos;s login
            credentials directly.
          </p>
        </article>
        <article>
          <h2>Cybersecurity concept</h2>
          <p>
            Bcrypt is a slow, salted hashing algorithm. That makes brute-force
            attacks harder and helps protect password storage systems.
          </p>
        </article>
      </section>
    </main>
  )
}

export default App
