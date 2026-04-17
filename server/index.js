import cors from 'cors'
import express from 'express'
import { algorithmCatalog } from '../shared/algorithmCatalog.js'
import { processCryptoOperation } from './services/cryptoEngine.js'

const app = express()
const port = Number(process.env.PORT) || 3001

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_request, response) => {
  response.json({ ok: true })
})

app.get('/api/algorithms', (_request, response) => {
  response.json({ algorithms: algorithmCatalog })
})

app.post('/api/process', async (request, response) => {
  try {
    const result = await processCryptoOperation(request.body)
    response.json(result)
  } catch (error) {
    response.status(400).json({
      error: error instanceof Error ? error.message : 'Unknown processing error',
    })
  }
})

app.listen(port, () => {
  console.log(`Cryptography learning API running on http://localhost:${port}`)
})

