import claudeService from './claudeService.js';
import googlePlacesService from './googlePlacesService.js';
import userService from './userService.js';

class RecommendationEngine {
  /**
   * Generate personalized recommendations based on user preferences and history
   */
  async getPersonalizedRecommendations(userId, context = 'general') {
    try {
      const user = userService.getUser(userId);
      const stats = userService.getUserInteractionStats(userId);

      if (!user) {
        return null;
      }

      const timeOfDay = this.getTimeOfDay();
      const suggestions = await claudeService.generateProactiveSuggestions(
        user.preferences,
        stats,
        timeOfDay
      );

      return {
        suggestions,
        timeOfDay,
        basedOn: {
          preferences: user.preferences,
          topInterests: stats.slice(0, 3)
        }
      };
    } catch (error) {
      console.error('Error generating personalized recommendations:', error);
      return null;
    }
  }

  /**
   * Get smart suggestions based on current context
   */
  async getContextualSuggestions(userId, currentQuery) {
    const user = userService.getUser(userId);

    if (!user) {
      return this.getDefaultSuggestions();
    }

    // Analyze the query to understand context
    const queryLower = currentQuery.toLowerCase();

    if (queryLower.includes('breakfast') || queryLower.includes('morning')) {
      return ['coffee shops', 'breakfast restaurants', 'bakeries'];
    } else if (queryLower.includes('lunch')) {
      return ['lunch spots', 'cafes', 'quick eats'];
    } else if (queryLower.includes('dinner') || queryLower.includes('evening')) {
      return ['dinner restaurants', 'fine dining', 'casual dining'];
    } else if (queryLower.includes('entertainment') || queryLower.includes('fun')) {
      return ['movie theaters', 'bowling alleys', 'arcades', 'parks'];
    } else if (queryLower.includes('outdoor') || queryLower.includes('nature')) {
      return ['parks', 'hiking trails', 'nature centers'];
    }

    // Use user's favorite categories
    if (user.preferences.favoriteCategories?.length > 0) {
      return user.preferences.favoriteCategories.slice(0, 3);
    }

    return this.getDefaultSuggestions();
  }

  /**
   * Determine if user would benefit from proactive suggestions
   */
  shouldShowProactiveSuggestions(userId) {
    const user = userService.getUser(userId);

    if (!user) {
      return false;
    }

    const stats = userService.getUserInteractionStats(userId);

    // Show proactive suggestions if user has some history
    return stats.length >= 3;
  }

  /**
   * Learn from user interactions to update preferences
   */
  learnFromInteraction(userId, placeType, interactionType = 'view') {
    const user = userService.getUser(userId);

    if (!user) {
      return;
    }

    const preferences = user.preferences;

    // Add to favorite categories if user views or favorites places of this type
    if (interactionType === 'view' || interactionType === 'favorite') {
      if (!preferences.favoriteCategories) {
        preferences.favoriteCategories = [];
      }

      if (!preferences.favoriteCategories.includes(placeType)) {
        preferences.favoriteCategories.push(placeType);

        // Keep only top 10 categories
        if (preferences.favoriteCategories.length > 10) {
          // Get stats to determine which to keep
          const stats = userService.getUserInteractionStats(userId);
          const topTypes = stats.slice(0, 10).map(s => s.place_type);
          preferences.favoriteCategories = topTypes;
        }

        userService.updatePreferences(userId, preferences);
      }
    }
  }

  /**
   * Get time of day for contextual recommendations
   */
  getTimeOfDay() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 11) {
      return 'morning';
    } else if (hour >= 11 && hour < 14) {
      return 'lunch';
    } else if (hour >= 14 && hour < 17) {
      return 'afternoon';
    } else if (hour >= 17 && hour < 21) {
      return 'evening';
    } else {
      return 'night';
    }
  }

  /**
   * Default suggestions for new users
   */
  getDefaultSuggestions() {
    const timeOfDay = this.getTimeOfDay();

    if (timeOfDay === 'morning') {
      return ['coffee shops', 'breakfast restaurants', 'bakeries'];
    } else if (timeOfDay === 'lunch') {
      return ['lunch restaurants', 'cafes', 'delis'];
    } else if (timeOfDay === 'evening') {
      return ['dinner restaurants', 'entertainment', 'events'];
    } else {
      return ['restaurants', 'attractions', 'shopping'];
    }
  }
}

export default new RecommendationEngine();
