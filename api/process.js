import { processCryptoOperation } from '../server/services/cryptoEngine.js'

async function parseBody(request) {
    return new Promise((resolve, reject) => {
        let data = ''

        request.on('data', (chunk) => {
            data += chunk.toString()
            // Prevent abuse
            if (data.length > 1e6) {
                request.connection.destroy()
                reject(new Error('Payload too large'))
            }
        })

        request.on('end', () => {
            if (!data) {
                reject(new Error('Empty request body'))
                return
            }
            try {
                resolve(JSON.parse(data))
            } catch (e) {
                reject(new Error('Invalid JSON in request body'))
            }
        })

        request.on('error', reject)
    })
}

export default async function handler(request, response) {
    // Set CORS headers
    response.setHeader('Access-Control-Allow-Origin', '*')
    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    response.setHeader('Content-Type', 'application/json')

    // Handle OPTIONS request
    if (request.method === 'OPTIONS') {
        response.status(200).end()
        return
    }

    // Handle POST request
    if (request.method === 'POST') {
        try {
            let body = request.body

            // Parse body if it's not already an object
            // (Vercel converts to object in serverless context, but we handle raw streams too)
            if (!body || typeof body !== 'object') {
                body = await parseBody(request)
            }

            // Validate required fields
            if (!body.algorithmId || !body.action) {
                response.status(400).json({
                    error: 'Missing required fields: algorithmId and action',
                })
                return
            }

            const result = await processCryptoOperation(body)
            response.status(200).json(result)
            return
        } catch (error) {
            console.error('Processing error:', error)
            const errorMessage = error instanceof Error ? error.message : 'Unknown processing error'
            response.status(400).json({ error: errorMessage })
            return
        }
    }

    // Method not allowed
    response.status(405).json({ error: 'Method not allowed' })
}
