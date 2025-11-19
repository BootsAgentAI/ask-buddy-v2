import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import QRCode from 'qrcode';

import userService from './services/userService.js';
import claudeService from './services/claudeService.js';
import googlePlacesService from './services/googlePlacesService.js';
import recommendationEngine from './services/recommendationEngine.js';
import { contentFilterMiddleware, hasBannedContent } from './middleware/contentFilter.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable for development
}));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.'
});

app.use('/api/', limiter);

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Create data directory if it doesn't exist
import { mkdirSync } from 'fs';
try {
  mkdirSync(path.join(__dirname, '../data'), { recursive: true });
} catch (err) {
  // Directory already exists
}

// Initialize database
import './database/db.js';

// API Routes

/**
 * Create a new user session
 */
app.post('/api/user/create', (req, res) => {
  try {
    const { name } = req.body;
    const userId = userService.createUser(name || 'Guest');
    const conversationId = userService.createConversation(userId);

    res.json({
      success: true,
      userId,
      conversationId
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create user session'
    });
  }
});

/**
 * Update user preferences
 */
app.post('/api/user/preferences', (req, res) => {
  try {
    const { userId, preferences } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    userService.updatePreferences(userId, preferences);

    res.json({
      success: true,
      message: 'Preferences updated successfully'
    });
  } catch (error) {
    console.error('Error updating preferences:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update preferences'
    });
  }
});

/**
 * Get user profile and stats
 */
app.get('/api/user/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const user = userService.getUser(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    const stats = userService.getUserInteractionStats(userId);
    const favorites = userService.getFavorites(userId);

    res.json({
      success: true,
      user,
      stats,
      favorites
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user data'
    });
  }
});

/**
 * Main chat endpoint - handles conversation with Claude AI
 */
app.post('/api/chat', contentFilterMiddleware, async (req, res) => {
  try {
    const { userId, conversationId, message } = req.body;

    if (!userId || !conversationId || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    // Update user's last active timestamp
    userService.updateLastActive(userId);

    // Store user message
    userService.addMessage(conversationId, 'user', message);

    // Get conversation history
    const history = userService.getConversationHistory(conversationId, 10);

    // Get user context
    const user = userService.getUser(userId);
    const stats = userService.getUserInteractionStats(userId);

    // Get Claude's response
    const claudeResponse = await claudeService.chat(
      message,
      history.slice(0, -1), // Exclude the message we just added
      user?.preferences,
      stats
    );

    let places = null;

    // If Claude wants to search for places
    if (claudeResponse.needsSearch) {
      places = await googlePlacesService.searchPlaces(claudeResponse.searchQuery);

      // Track interactions for learning
      if (places && places.length > 0) {
        places.forEach(place => {
          const primaryType = place.types?.[0] || 'unknown';
          userService.trackInteraction(userId, place.id, place.displayName?.text, primaryType, 'view');
          recommendationEngine.learnFromInteraction(userId, primaryType, 'view');
        });
      }

      // Format places for response
      if (places && places.length > 0) {
        places = places.map(place => ({
          ...googlePlacesService.formatPlaceForResponse(place),
          photoUrl: googlePlacesService.getPhotoUrl(place.photos?.[0]?.name)
        }));
      }
    }

    // Store Claude's response
    userService.addMessage(conversationId, 'assistant', claudeResponse.message);

    res.json({
      success: true,
      response: {
        message: claudeResponse.message,
        places,
        conversational: claudeResponse.conversational
      }
    });

  } catch (error) {
    console.error('Error in chat:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message'
    });
  }
});

/**
 * Get personalized recommendations
 */
app.post('/api/recommendations', async (req, res) => {
  try {
    const { userId, context } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const recommendations = await recommendationEngine.getPersonalizedRecommendations(userId, context);

    res.json({
      success: true,
      recommendations
    });
  } catch (error) {
    console.error('Error getting recommendations:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get recommendations'
    });
  }
});

/**
 * Add a place to favorites
 */
app.post('/api/favorites/add', (req, res) => {
  try {
    const { userId, placeId, placeName, placeData } = req.body;

    if (!userId || !placeId || !placeName) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    userService.addFavorite(userId, placeId, placeName, placeData);

    // Learn from this interaction
    const primaryType = placeData.types?.[0] || 'unknown';
    recommendationEngine.learnFromInteraction(userId, primaryType, 'favorite');

    res.json({
      success: true,
      message: 'Added to favorites'
    });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add favorite'
    });
  }
});

/**
 * Get conversation history
 */
app.get('/api/conversation/:conversationId', (req, res) => {
  try {
    const { conversationId } = req.params;
    const history = userService.getConversationHistory(conversationId, 50);

    res.json({
      success: true,
      history
    });
  } catch (error) {
    console.error('Error fetching conversation:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch conversation'
    });
  }
});

/**
 * Generate QR code for mobile access
 */
app.get('/api/qrcode', async (req, res) => {
  try {
    const baseUrl = process.env.BASE_URL || `http://localhost:${PORT}`;
    const qrCodeDataUrl = await QRCode.toDataURL(baseUrl);

    res.json({
      success: true,
      qrCode: qrCodeDataUrl,
      url: baseUrl
    });
  } catch (error) {
    console.error('Error generating QR code:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate QR code'
    });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    city: process.env.CITY_NAME || 'Valparaiso'
  });
});

// Serve the main app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🐕 Ask Buddy server running on http://localhost:${PORT}`);
  console.log(`📍 Serving: ${process.env.CITY_NAME || 'Valparaiso'}`);
  console.log(`🔑 Claude API Key: ${process.env.CLAUDE_API_KEY ? 'Configured ✓' : 'Missing ✗'}`);
  console.log(`🗺️  Google Places API Key: ${process.env.GOOGLE_PLACES_API_KEY ? 'Configured ✓' : 'Missing ✗'}`);
});

export default app;
