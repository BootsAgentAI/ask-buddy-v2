import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 3600 }); // Cache for 1 hour

class GooglePlacesService {
  constructor() {
    this.apiKey = process.env.GOOGLE_PLACES_API_KEY;
    this.cityName = process.env.CITY_NAME || 'Valparaiso';
    this.cityLat = parseFloat(process.env.CITY_LATITUDE || '41.4839');
    this.cityLng = parseFloat(process.env.CITY_LONGITUDE || '-87.0611');
    this.searchRadius = parseInt(process.env.SEARCH_RADIUS || '5000');
  }

  async searchPlaces(query, maxResults = 5) {
    const cacheKey = `search:${query}:${maxResults}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      console.log('Returning cached results for:', query);
      return cached;
    }

    const url = 'https://places.googleapis.com/v1/places:searchText';

    const requestBody = {
      textQuery: `${query} in ${this.cityName}`,
      locationBias: {
        circle: {
          center: {
            latitude: this.cityLat,
            longitude: this.cityLng
          },
          radius: this.searchRadius
        }
      },
      maxResultCount: maxResults
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': this.apiKey,
          'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.googleMapsUri,places.currentOpeningHours,places.photos,places.types,places.priceLevel'
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`Google Places API error: ${response.status}`);
      }

      const data = await response.json();
      const places = data.places || [];

      // Cache the results
      cache.set(cacheKey, places);

      return places;
    } catch (error) {
      console.error('Error searching places:', error);
      throw error;
    }
  }

  async getPlaceDetails(placeId) {
    const cacheKey = `place:${placeId}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    // In a real implementation, you would fetch detailed place information
    // For now, we'll return null as place details require a different API call
    return null;
  }

  formatPlaceForResponse(place) {
    const rating = place.rating ? place.rating.toFixed(1) : 'N/A';
    const reviewCount = place.userRatingCount || 0;
    const openNow = place.currentOpeningHours?.openNow;
    const types = place.types || [];
    const priceLevel = place.priceLevel || 'PRICE_LEVEL_UNSPECIFIED';

    return {
      id: place.id,
      name: place.displayName?.text || 'Unknown',
      address: place.formattedAddress,
      rating,
      reviewCount,
      openNow,
      types,
      priceLevel,
      mapsUri: place.googleMapsUri,
      photoReference: place.photos?.[0]?.name
    };
  }

  getPhotoUrl(photoReference, maxWidth = 400) {
    if (!photoReference) return null;
    return `https://places.googleapis.com/v1/${photoReference}/media?maxWidthPx=${maxWidth}&key=${this.apiKey}`;
  }
}

export default new GooglePlacesService();
