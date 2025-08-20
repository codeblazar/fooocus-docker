const express = require('express');
const axios = require('axios');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

const FOOOCUS_API_URL = process.env.FOOOCUS_API_URL || 'http://localhost:8888';
const FOOOCUS_API_KEY = process.env.FOOOCUS_API_KEY || 'your-secure-api-key-here';

app.use(express.json());
app.use(express.static('public'));

// Serve the main UI
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Gallery endpoint - show all images organized by date
app.get('/gallery', (req, res) => {
    const outputsPath = '/app/outputs/files'; // Path inside container
    const gallery = {};
    
    try {
        if (fs.existsSync(outputsPath)) {
            const dates = fs.readdirSync(outputsPath).filter(item => {
                return fs.statSync(path.join(outputsPath, item)).isDirectory();
            }).sort().reverse(); // Most recent first
            
            dates.forEach(date => {
                const datePath = path.join(outputsPath, date);
                const images = fs.readdirSync(datePath)
                    .filter(file => file.endsWith('.png'))
                    .map(file => ({
                        name: file,
                        path: `/outputs/${date}/${file}`,
                        fullPath: path.join(datePath, file),
                        created: fs.statSync(path.join(datePath, file)).mtime
                    }))
                    .sort((a, b) => b.created - a.created); // Most recent first
                
                if (images.length > 0) {
                    gallery[date] = images;
                }
            });
        }
    } catch (error) {
        console.error('Gallery error:', error);
    }
    
    res.json(gallery);
});

// Serve output images statically
app.use('/outputs', express.static('/app/outputs/files'));

// Redirect to advanced interface (Fooocus API's built-in UI)
app.get('/advanced', (req, res) => {
    res.redirect(`${FOOOCUS_API_URL}`);
});

// Proxy to Fooocus API
app.post('/api/generate', async (req, res) => {
    try {
        const response = await axios.post(
            `${FOOOCUS_API_URL}/v1/generation/text-to-image`,
            req.body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-KEY': FOOOCUS_API_KEY
                },
                timeout: 120000 // 2 minutes
            }
        );
        
        // Log the response for debugging
        console.log('API Response structure:', JSON.stringify(response.data, null, 2));
        
        res.json(response.data);
    } catch (error) {
        console.error('API Error:', error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: error.response?.data || 'Failed to generate image'
        });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🎨 Fooocus UI running on http://0.0.0.0:${PORT}`);
    console.log(`🔗 Connected to API: ${FOOOCUS_API_URL}`);
});
