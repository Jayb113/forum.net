import { kv } from '@vercel/kv';

export default async function handler(request, response) {
    if (request.method !== 'GET') {
        return response.status(405).json({ error: 'Method not allowed' });
    }

    try {
        // Puxa a lista de pastes global
        const repository = await kv.get('devRepository') || [];
        return response.status(200).json(repository);
    } catch (error) {
        return response.status(500).json({ error: error.message });
    }
}