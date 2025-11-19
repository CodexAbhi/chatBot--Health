const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Add fetch for Node.js (required for Mistral API calls)
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve static files from public directory

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'Healthcare Chatbot Server is running',
        mistralConfigured: !!process.env.MISTRAL_API_KEY
    });
});

// Chat endpoint
app.post('/chat', async (req, res) => {
    try {
        const { message, history } = req.body;

        console.log('📩 Received chat request:', { message: message.substring(0, 50) + '...' });

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        if (!process.env.MISTRAL_API_KEY) {
            console.error('❌ Mistral API key not configured');
            return res.status(500).json({ error: 'Mistral API key not configured' });
        }

        console.log('🔑 API key configured, calling Mistral...');
        const response = await callMistralAPI(message, history);
        console.log('✅ Mistral response received:', response.substring(0, 100) + '...');
        
        res.json({ response });

    } catch (error) {
        console.error('❌ Chat error:', error.message);
        console.error('Stack trace:', error.stack);
        res.status(500).json({ 
            error: 'Failed to process chat message',
            details: error.message 
        });
    }
});

async function callMistralAPI(message, conversationHistory = []) {
    console.log('🤖 Preparing Mistral API call...');
    
    const systemPrompt = `You are a knowledgeable healthcare assistant AI. Your role is to:

1. Provide helpful, accurate medical information and health guidance
2. Help users understand symptoms, conditions, and general health topics
3. Offer wellness tips and preventive care advice
4. Answer questions about medications, treatments, and medical procedures
5. Provide emotional support and reassurance when appropriate

Important guidelines:
- Always remind users that you cannot replace professional medical advice
- For serious symptoms or emergencies, strongly recommend immediate medical attention
- Be empathetic and understanding of health concerns
- Provide evidence-based information when possible
- Ask clarifying questions to better understand their concerns
- Maintain patient confidentiality and privacy
- Never provide specific diagnoses or treatment plans
- Encourage users to consult healthcare professionals for personalized advice

Remember: You have access to the user's chat history, so reference previous conversations when relevant to provide continuity of care and personalized responses.`;

    const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: message }
    ];

    console.log('📤 Making request to Mistral API...');
    
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${process.env.MISTRAL_API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: 'mistral-medium', // Changed from mistral-large-latest
            messages: messages,
            temperature: 0.7,
            max_tokens: 1000
        })
    });

    console.log('📥 Mistral API response status:', response.status);

    if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Mistral API error response:', errorText);
        
        let errorData;
        try {
            errorData = JSON.parse(errorText);
        } catch (e) {
            errorData = { message: errorText };
        }
        
        throw new Error(errorData.error?.message || errorData.message || `Mistral API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Mistral API call successful');
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('Invalid response structure from Mistral API');
    }
    
    return data.choices[0].message.content;
}

// Serve the frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🏥 Healthcare Chatbot Server running on http://localhost:${PORT}`);
    console.log(`📋 Mistral API configured: ${process.env.MISTRAL_API_KEY ? '✅ Yes' : '❌ No'}`);
    if (!process.env.MISTRAL_API_KEY) {
        console.log('⚠️  Please set your MISTRAL_API_KEY in the .env file');
    }
});