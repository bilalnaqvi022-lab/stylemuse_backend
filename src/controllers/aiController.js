const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// @POST /api/ai/generate
exports.generateOutfit = async (req, res, next) => {
  try {
    const { occasion, colorPreference, season, userMessage } = req.body;

    if (!occasion && !userMessage) {
      return res.status(400).json({ success: false, message: 'Occasion or message is required' });
    }

    const prompt = buildPrompt({ occasion, colorPreference, season, userMessage });

    const message = await client.messages.create({
      model: 'claude-opus-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const rawText = message.content[0].text;
    const cleaned = rawText.replace(/```json|```/g, '').trim();

    let suggestion;
    try {
      suggestion = JSON.parse(cleaned);
    } catch {
      // If JSON parse fails, return structured error
      return res.status(500).json({
        success: false,
        message: 'AI returned unexpected format. Please try again.',
      });
    }

    // Validate required fields
    if (!suggestion.outfitName || !suggestion.items) {
      return res.status(500).json({
        success: false,
        message: 'AI response incomplete. Please try again.',
      });
    }

    res.json({ success: true, suggestion });
  } catch (err) {
    if (err.status === 401) {
      return res.status(500).json({
        success: false,
        message: 'AI service authentication failed. Check your API key.',
      });
    }
    if (err.status === 429) {
      return res.status(429).json({
        success: false,
        message: 'AI rate limit reached. Please try again in a moment.',
      });
    }
    next(err);
  }
};

function buildPrompt({ occasion, colorPreference, season, userMessage }) {
  const context = userMessage
    ? `User request: "${userMessage}"`
    : `Occasion: ${occasion}${colorPreference ? `, Color preference: ${colorPreference}` : ''}${season ? `, Season: ${season}` : ''}`;

  return `You are StyleMuse AI, an expert personal fashion stylist. Generate a complete outfit suggestion.

${context}

Respond ONLY with a valid JSON object in exactly this format (no markdown, no extra text):
{
  "outfitName": "Creative outfit name (3-5 words)",
  "emoji": "Single relevant emoji",
  "description": "2-sentence outfit description explaining the vibe and who it's for",
  "colorPalette": "3-4 specific color names that work together",
  "stylingTip": "One specific, actionable styling tip",
  "occasion": "${occasion || 'Casual'}",
  "items": [
    {
      "name": "Specific item name",
      "category": "One of: Tops/Bottoms/Shoes/Outerwear/Accessories/Dresses/Bags",
      "description": "Why this piece works for the occasion",
      "colorHint": "Specific color recommendation"
    }
  ]
}

Rules:
- Include exactly 4-6 items
- Be specific with item names (e.g., "Wide-leg linen trousers" not just "trousers")  
- Make it fashion-forward but wearable
- Color hints must be specific (e.g., "Ivory white" not just "white")
- Return ONLY the JSON object, nothing else`;
}
