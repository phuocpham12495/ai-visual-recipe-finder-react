const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const { GoogleGenAI } = require('@google/genai');
const db = require('./database');

// Configure Multer for processing multipart/form-data images
const upload = multer({ dest: 'uploads/' });

// Initialize Gemini (Will read GEMINI_API_KEY from env implicitly, or handle missing key safely)
let ai;
try {
    ai = new GoogleGenAI({});
} catch (e) {
    console.warn("GoogleGenAI initialized without API key! The /upload-image endpoint will fail until configured.");
}

router.post('/upload-image', upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image provided or invalid format.' });
    }

    try {
        if (!process.env.GEMINI_API_KEY) {
            fs.unlinkSync(req.file.path);
            return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in the Backend.' });
        }

        const fileContent = fs.readFileSync(req.file.path);
        const base64Data = fileContent.toString('base64');
        const mimeType = req.file.mimetype;

        const result = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                {
                    role: 'user',
                    parts: [
                        { text: 'Identify the raw food ingredients in this image. Return ONLY a comma separated list of singular lowercase ingredients in english. e.g. "egg, tomato, onion". Do not include extra text. If no food found, return "none".' },
                        { inlineData: { data: base64Data, mimeType: mimeType } }
                    ]
                }
            ]
        });

        const textResponse = result.text.toLowerCase().trim();
        let identifiedIngredients = [];
        
        if (textResponse && textResponse !== 'none') {
            identifiedIngredients = textResponse.split(',').map(i => i.trim()).filter(i => i);
        }

        if (identifiedIngredients.length === 0) {
            fs.unlinkSync(req.file.path);
            return res.status(200).json({ success: true, identifiedIngredients: [], suggestedRecipes: [] });
        }

        // Search for matching recipes
        const placeholders = identifiedIngredients.map(() => '?').join(',');
        const query = `
            SELECT r.id, r.name, r.image_url, COUNT(ri.ingredient_id) as match_count
            FROM recipes r
            JOIN recipe_ingredients ri ON r.id = ri.recipe_id
            JOIN ingredients i ON ri.ingredient_id = i.id
            WHERE LOWER(i.name) IN (${placeholders})
            GROUP BY r.id
            ORDER BY match_count DESC
        `;

        db.all(query, identifiedIngredients, (err, rows) => {
            if (err) {
                console.error(err);
                fs.unlinkSync(req.file.path);
                return res.status(500).json({ error: 'Database query error.' });
            }

            fs.unlinkSync(req.file.path);
            res.json({
                success: true,
                identifiedIngredients,
                suggestedRecipes: rows || []
            });
        });

    } catch (error) {
        console.error('Error processing image:', error);
        if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        res.status(500).json({ error: 'Failed to process the image.' });
    }
});

router.get('/recipes/:id', (req, res) => {
    const recipeId = req.params.id;
    
    db.get(`SELECT * FROM recipes WHERE id = ?`, [recipeId], (err, recipe) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!recipe) return res.status(404).json({ error: 'Recipe not found' });

        db.all(`
            SELECT i.name, ri.quantity, ri.unit
            FROM recipe_ingredients ri
            JOIN ingredients i ON ri.ingredient_id = i.id
            WHERE ri.recipe_id = ?
        `, [recipeId], (err, ingredients) => {
            if (err) return res.status(500).json({ error: 'Database error' });
            
            recipe.ingredients = ingredients;
            recipe.instructions = recipe.instructions.split('\\n');
            res.json(recipe);
        });
    });
});

module.exports = router;
