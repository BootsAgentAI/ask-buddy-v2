const BANNED_KEYWORDS = [
  'adult', 'tobacco', 'vape', 'dispensary', 'cannabis',
  'marijuana', 'weed', 'firearms', 'guns', 'strip club',
  'liquor store', 'smoke shop', '18+', '21+', 'casino',
  'gentlemen\'s club', 'adult entertainment', 'sex shop',
  'hookah', 'cigar', 'cigarette', 'vaping'
];

export function hasBannedContent(text) {
  const lowerText = text.toLowerCase();
  return BANNED_KEYWORDS.some(keyword => lowerText.includes(keyword));
}

export function contentFilterMiddleware(req, res, next) {
  const { message } = req.body;

  if (message && hasBannedContent(message)) {
    return res.json({
      success: true,
      response: {
        message: "Woof! 🐕 I'm a family-friendly guide! Let me help you find something fun that everyone can enjoy! Try asking about restaurants, parks, shopping, or entertainment instead!",
        filtered: true,
        conversational: true
      }
    });
  }

  next();
}
