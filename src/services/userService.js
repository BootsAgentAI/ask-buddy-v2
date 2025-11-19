import db from '../database/db.js';
import { v4 as uuidv4 } from 'uuid';

class UserService {
  createUser(name = 'Guest') {
    const userId = uuidv4();
    const stmt = db.prepare('INSERT INTO users (id, name, preferences) VALUES (?, ?, ?)');
    const defaultPreferences = JSON.stringify({
      dietary: [],
      interests: [],
      priceRange: 'any',
      distance: 5000,
      favoriteCategories: []
    });

    stmt.run(userId, name, defaultPreferences);
    return userId;
  }

  getUser(userId) {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    const user = stmt.get(userId);

    if (user && user.preferences) {
      user.preferences = JSON.parse(user.preferences);
    }

    return user;
  }

  updatePreferences(userId, preferences) {
    const stmt = db.prepare('UPDATE users SET preferences = ? WHERE id = ?');
    stmt.run(JSON.stringify(preferences), userId);
  }

  updateLastActive(userId) {
    const stmt = db.prepare('UPDATE users SET last_active = CURRENT_TIMESTAMP WHERE id = ?');
    stmt.run(userId);
  }

  createConversation(userId) {
    const conversationId = uuidv4();
    const stmt = db.prepare('INSERT INTO conversations (id, user_id) VALUES (?, ?)');
    stmt.run(conversationId, userId);
    return conversationId;
  }

  addMessage(conversationId, role, content) {
    const messageId = uuidv4();
    const stmt = db.prepare('INSERT INTO messages (id, conversation_id, role, content) VALUES (?, ?, ?, ?)');
    stmt.run(messageId, conversationId, role, content);
    return messageId;
  }

  getConversationHistory(conversationId, limit = 20) {
    const stmt = db.prepare(`
      SELECT role, content, created_at
      FROM messages
      WHERE conversation_id = ?
      ORDER BY created_at DESC
      LIMIT ?
    `);

    return stmt.all(conversationId, limit).reverse();
  }

  trackInteraction(userId, placeId, placeName, placeType, interactionType = 'view') {
    const stmt = db.prepare(`
      INSERT INTO user_interactions (user_id, place_id, place_name, place_type, interaction_type)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(userId, placeId, placeName, placeType, interactionType);
  }

  getUserInteractionStats(userId) {
    const stmt = db.prepare(`
      SELECT
        place_type,
        COUNT(*) as count
      FROM user_interactions
      WHERE user_id = ?
      GROUP BY place_type
      ORDER BY count DESC
      LIMIT 10
    `);

    return stmt.all(userId);
  }

  addFavorite(userId, placeId, placeName, placeData) {
    const stmt = db.prepare(`
      INSERT INTO user_favorites (user_id, place_id, place_name, place_data)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(userId, placeId, placeName, JSON.stringify(placeData));
  }

  getFavorites(userId) {
    const stmt = db.prepare('SELECT * FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC');
    const favorites = stmt.all(userId);

    return favorites.map(fav => ({
      ...fav,
      place_data: JSON.parse(fav.place_data)
    }));
  }
}

export default new UserService();
