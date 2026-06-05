import { kv } from '@vercel/kv';

export default async function handler(request, response) {
    if (request.method !== 'POST') {
        return response.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const filePaste = request.body;
        
        // Puxa a lista atual de pastes ou cria uma vazia
        let repository = await kv.get('devRepository') || [];
        
        // Adiciona o novo paste
        repository.push(filePaste);
        
        // Guarda de volta no Vercel KV
        await kv.set('devRepository', repository);

        return response.status(200).json({ success: true });
    } catch (error) {
        return response.status(500).json({ error: error.message });
    }
}