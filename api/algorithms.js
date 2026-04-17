import { algorithmCatalog } from '../shared/algorithmCatalog.js'

export default function handler(request, response) {
    // Set CORS headers
    response.setHeader('Access-Control-Allow-Origin', '*')
    response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    response.setHeader('Content-Type', 'application/json')

    // Handle OPTIONS request
    if (request.method === 'OPTIONS') {
        response.status(200).end()
        return
    }

    // Handle GET request
    if (request.method === 'GET') {
        try {
            response.status(200).json({ algorithms: algorithmCatalog })
        } catch (error) {
            console.error('Error in /api/algorithms:', error)
            response.status(500).json({ error: 'Server error' })
        }
        return
    }

    // Method not allowed
    response.status(405).json({ error: 'Method not allowed' })
}
