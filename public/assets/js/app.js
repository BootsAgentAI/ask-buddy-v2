// App State
const state = {
    userId: null,
    conversationId: null,
    preferences: {
        dietary: [],
        interests: [],
        priceRange: 'any',
        distance: 5000,
        favoriteCategories: []
    },
    userName: 'Guest',
    favorites: [],
    cityName: 'Your City'
};

// API Base URL
const API_BASE = window.location.origin + '/api';

// Initialize app on load
document.addEventListener('DOMContentLoaded', init);

async function init() {
    console.log('🐕 Ask Buddy initializing...');

    // Get city name from API
    try {
        const response = await fetch(`${API_BASE}/health`);
        const data = await response.json();
        state.cityName = data.city || 'Your City';
        updateCityName();
    } catch (error) {
        console.error('Error fetching city name:', error);
    }

    // Setup event listeners
    setupEventListeners();

    // Check if user has existing session
    const savedUserId = localStorage.getItem('askBuddyUserId');
    const savedConversationId = localStorage.getItem('askBuddyConversationId');

    if (savedUserId && savedConversationId) {
        state.userId = savedUserId;
        state.conversationId = savedConversationId;

        // Load user data
        await loadUserData();

        // Skip to main app
        showMainApp();

        // Show proactive suggestions
        setTimeout(showProactiveSuggestions, 2000);
    }
}

function updateCityName() {
    const cityElements = document.querySelectorAll('.city-name, #headerSubtitle');
    cityElements.forEach(el => {
        if (el.id === 'headerSubtitle') {
            el.textContent = `Your ${state.cityName} Guide`;
        } else {
            el.textContent = state.cityName;
        }
    });
}

function setupEventListeners() {
    // Welcome screen
    document.getElementById('startBtn')?.addEventListener('click', showOnboarding);

    // Onboarding
    document.getElementById('savePreferencesBtn')?.addEventListener('click', savePreferences);
    document.getElementById('skipBtn')?.addEventListener('click', skipOnboarding);

    // Preference chips
    setupChips('dietaryChips', 'dietary', true);
    setupChips('interestChips', 'interests', true);
    setupChips('priceChips', 'priceRange', false);

    // Chat
    document.getElementById('sendBtn')?.addEventListener('click', sendMessage);
    document.getElementById('userInput')?.addEventListener('keypress', handleKeyPress);

    // Header buttons
    document.getElementById('profileBtn')?.addEventListener('click', () => openModal('profileModal'));
    document.getElementById('favoritesBtn')?.addEventListener('click', () => openModal('favoritesModal'));
    document.getElementById('qrBtn')?.addEventListener('click', showQRCode);

    // Modal close buttons
    document.querySelectorAll('.close-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.target.dataset.modal;
            closeModal(modalId);
        });
    });

    // Close modals on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });

    // Suggestions banner
    document.getElementById('closeSuggestionsBtn')?.addEventListener('click', () => {
        document.getElementById('suggestionsBanner').classList.add('hidden');
    });
}

function setupChips(containerId, preferenceKey, multiSelect) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const chips = container.querySelectorAll('.chip');

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            if (multiSelect) {
                // Toggle chip
                chip.classList.toggle('active');

                // Update state
                const value = chip.dataset.value;
                if (chip.classList.contains('active')) {
                    if (!state.preferences[preferenceKey].includes(value)) {
                        state.preferences[preferenceKey].push(value);
                    }
                } else {
                    state.preferences[preferenceKey] = state.preferences[preferenceKey].filter(v => v !== value);
                }
            } else {
                // Single select - deactivate others
                chips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                state.preferences[preferenceKey] = chip.dataset.value;
            }
        });
    });
}

function showOnboarding() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('onboardingScreen').classList.remove('hidden');
}

async function savePreferences() {
    const nameInput = document.getElementById('userName');
    if (nameInput && nameInput.value.trim()) {
        state.userName = nameInput.value.trim();
    }

    // Create user session
    await createUserSession();

    // Update preferences on server
    await updateUserPreferences();

    showMainApp();

    // Show proactive suggestions after a delay
    setTimeout(showProactiveSuggestions, 3000);
}

async function skipOnboarding() {
    await createUserSession();
    showMainApp();
}

async function createUserSession() {
    try {
        const response = await fetch(`${API_BASE}/user/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: state.userName })
        });

        const data = await response.json();

        if (data.success) {
            state.userId = data.userId;
            state.conversationId = data.conversationId;

            // Save to localStorage
            localStorage.setItem('askBuddyUserId', state.userId);
            localStorage.setItem('askBuddyConversationId', state.conversationId);

            console.log('✓ User session created');
        }
    } catch (error) {
        console.error('Error creating user session:', error);
    }
}

async function updateUserPreferences() {
    try {
        const response = await fetch(`${API_BASE}/user/preferences`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: state.userId,
                preferences: state.preferences
            })
        });

        const data = await response.json();

        if (data.success) {
            console.log('✓ Preferences updated');
        }
    } catch (error) {
        console.error('Error updating preferences:', error);
    }
}

async function loadUserData() {
    try {
        const response = await fetch(`${API_BASE}/user/${state.userId}`);
        const data = await response.json();

        if (data.success) {
            state.preferences = data.user.preferences;
            state.favorites = data.favorites;
            state.userName = data.user.name || 'Guest';

            // Update greeting
            const greeting = document.getElementById('initialGreeting');
            if (greeting) {
                greeting.textContent = `Welcome back${state.userName !== 'Guest' ? ', ' + state.userName : ''}! What can I help you find today?`;
            }

            // Update quick actions based on user history
            if (data.stats && data.stats.length > 0) {
                updateQuickActions(data.stats);
            }
        }
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

function updateQuickActions(stats) {
    const container = document.getElementById('quickActions');
    if (!container) return;

    const categoryIcons = {
        'restaurant': '🍽️',
        'cafe': '☕',
        'park': '🌳',
        'shopping_mall': '🛍️',
        'movie_theater': '🎬',
        'museum': '🎨',
        'bar': '🍺',
        'gym': '💪',
        'hotel': '🏨',
        'bakery': '🥐'
    };

    // Get top 4 categories
    const topCategories = stats.slice(0, 4);

    container.innerHTML = topCategories.map(stat => {
        const icon = categoryIcons[stat.place_type] || '📍';
        const label = stat.place_type.replace(/_/g, ' ');
        return `<button class="quick-btn" onclick="quickSearch('${label}')">${icon} ${capitalize(label)}</button>`;
    }).join('');

    // Add a few default ones
    container.innerHTML += `
        <button class="quick-btn" onclick="quickSearch('restaurants')">🍽️ Restaurants</button>
        <button class="quick-btn" onclick="quickSearch('coffee')">☕ Coffee</button>
    `;
}

function showMainApp() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('onboardingScreen').classList.add('hidden');
    document.getElementById('appContainer').classList.remove('hidden');

    updateCityName();
}

async function showProactiveSuggestions() {
    if (!state.userId) return;

    try {
        const response = await fetch(`${API_BASE}/recommendations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ userId: state.userId })
        });

        const data = await response.json();

        if (data.success && data.recommendations) {
            const banner = document.getElementById('suggestionsBanner');
            const text = document.getElementById('suggestionsText');

            if (banner && text) {
                text.textContent = data.recommendations.suggestions;
                banner.classList.remove('hidden');
            }
        }
    } catch (error) {
        console.error('Error fetching suggestions:', error);
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

window.quickSearch = function(category) {
    const input = document.getElementById('userInput');
    if (input) {
        input.value = `Find ${category}`;
        sendMessage();
    }
};

async function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input?.value.trim();

    if (!message || !state.userId) return;

    // Add user message to chat
    addUserMessage(message);
    input.value = '';

    // Show typing indicator
    showTyping();

    try {
        const response = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: state.userId,
                conversationId: state.conversationId,
                message
            })
        });

        const data = await response.json();

        hideTyping();

        if (data.success) {
            // Add Buddy's response
            await sleep(300);
            addBuddyMessage(data.response.message);

            // If there are place results, show them
            if (data.response.places && data.response.places.length > 0) {
                for (const place of data.response.places) {
                    await sleep(800);
                    addPlaceCard(place);
                }

                await sleep(500);
                addBuddyMessage("What do you think? Need anything else? 🐾");
            }
        } else {
            addBuddyMessage("Oops! Something went wrong. Let's try that again! 🐕");
        }
    } catch (error) {
        hideTyping();
        console.error('Error sending message:', error);
        addBuddyMessage("Woof! I'm having trouble connecting. Please try again! 🐕");
    }
}

function addUserMessage(text) {
    const chatArea = document.getElementById('chatArea');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `
        <div class="text-bubble">${escapeHtml(text)}</div>
    `;
    chatArea.appendChild(messageDiv);
    scrollToBottom();
}

function addBuddyMessage(text) {
    const chatArea = document.getElementById('chatArea');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message buddy';
    messageDiv.innerHTML = `
        <div class="avatar-small">
            <div class="buddy-icon-tiny">🐕</div>
        </div>
        <div class="text-bubble">${escapeHtml(text)}</div>
    `;
    chatArea.appendChild(messageDiv);
    scrollToBottom();
}

function addPlaceCard(place) {
    const chatArea = document.getElementById('chatArea');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message buddy';

    const rating = place.rating !== 'N/A' ? parseFloat(place.rating) : 0;
    const stars = rating > 0 ? '⭐'.repeat(Math.round(rating)) : '⭐';
    const openStatus = place.openNow;
    const statusBadge = openStatus === true
        ? '<span class="status-badge status-open">🟢 Open Now</span>'
        : openStatus === false
        ? '<span class="status-badge status-closed">🔴 Closed</span>'
        : '';

    const isFavorited = state.favorites.some(fav => fav.place_id === place.id);

    messageDiv.innerHTML = `
        <div class="avatar-small">
            <div class="buddy-icon-tiny">🐕</div>
        </div>
        <div class="place-card">
            ${place.photoUrl ? `<img src="${place.photoUrl}" alt="${place.name}" class="place-image" onerror="this.style.display='none'">` : ''}
            <div class="place-content">
                <div class="place-name">${escapeHtml(place.name)}</div>
                <div class="place-rating">
                    <span class="stars">${stars}</span>
                    <span>${place.rating}</span>
                    <span class="review-count">(${place.reviewCount} reviews)</span>
                </div>
                <div class="place-details">
                    <p>📍 ${escapeHtml(place.address || 'Address not available')}</p>
                    ${statusBadge}
                </div>
                <div class="place-actions">
                    ${place.mapsUri ? `<a href="${place.mapsUri}" target="_blank" class="place-link">Get Directions 🗺️</a>` : ''}
                    <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" onclick="toggleFavorite('${place.id}', '${escapeHtml(place.name)}', ${escapeHtml(JSON.stringify(place))})">
                        ${isFavorited ? '❤️ Saved' : '🤍 Save'}
                    </button>
                </div>
            </div>
        </div>
    `;

    chatArea.appendChild(messageDiv);
    scrollToBottom();
}

window.toggleFavorite = async function(placeId, placeName, placeData) {
    if (!state.userId) return;

    const isFavorited = state.favorites.some(fav => fav.place_id === placeId);

    if (isFavorited) {
        // Remove from favorites (client-side only for now)
        state.favorites = state.favorites.filter(fav => fav.place_id !== placeId);
        addBuddyMessage(`Removed ${placeName} from your favorites.`);
    } else {
        // Add to favorites
        try {
            const response = await fetch(`${API_BASE}/favorites/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    userId: state.userId,
                    placeId,
                    placeName,
                    placeData
                })
            });

            const data = await response.json();

            if (data.success) {
                state.favorites.push({ place_id: placeId, place_name: placeName, place_data: placeData });
                addBuddyMessage(`Added ${placeName} to your favorites! ❤️`);
            }
        } catch (error) {
            console.error('Error adding favorite:', error);
        }
    }

    // Update all favorite buttons for this place
    updateFavoriteButtons(placeId, !isFavorited);
};

function updateFavoriteButtons(placeId, isFavorited) {
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        if (btn.onclick.toString().includes(placeId)) {
            if (isFavorited) {
                btn.classList.add('favorited');
                btn.innerHTML = '❤️ Saved';
            } else {
                btn.classList.remove('favorited');
                btn.innerHTML = '🤍 Save';
            }
        }
    });
}

function showTyping() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.classList.remove('hidden');
        scrollToBottom();
    }
}

function hideTyping() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.classList.add('hidden');
    }
}

function scrollToBottom() {
    const chatArea = document.getElementById('chatArea');
    if (chatArea) {
        setTimeout(() => {
            chatArea.scrollTop = chatArea.scrollHeight;
        }, 100);
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    // Load content based on modal type
    if (modalId === 'profileModal') {
        loadProfileModal();
    } else if (modalId === 'favoritesModal') {
        loadFavoritesModal();
    }

    modal.classList.remove('hidden');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

function loadProfileModal() {
    const content = document.getElementById('profileContent');
    if (!content) return;

    const dietary = state.preferences.dietary.join(', ') || 'None';
    const interests = state.preferences.interests.join(', ') || 'None';
    const priceRange = capitalize(state.preferences.priceRange);

    content.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 8px;">Name</h3>
            <p style="color: var(--text-secondary);">${state.userName}</p>
        </div>
        <div style="margin-bottom: 20px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 8px;">Dietary Preferences</h3>
            <p style="color: var(--text-secondary);">${dietary}</p>
        </div>
        <div style="margin-bottom: 20px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 8px;">Interests</h3>
            <p style="color: var(--text-secondary);">${interests}</p>
        </div>
        <div style="margin-bottom: 20px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 8px;">Price Range</h3>
            <p style="color: var(--text-secondary);">${priceRange}</p>
        </div>
        <button onclick="resetSession()" style="width: 100%; padding: 12px; background: #ef4444; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
            Reset Session
        </button>
    `;
}

function loadFavoritesModal() {
    const content = document.getElementById('favoritesContent');
    if (!content) return;

    if (state.favorites.length === 0) {
        content.innerHTML = '<p class="empty-state">No favorites yet! Save places you love.</p>';
        return;
    }

    content.innerHTML = state.favorites.map(fav => {
        const place = fav.place_data;
        return `
            <div style="padding: 15px; border: 1px solid var(--border); border-radius: 12px; margin-bottom: 12px;">
                <h3 style="font-size: 15px; font-weight: 600; margin-bottom: 6px;">${escapeHtml(fav.place_name)}</h3>
                <p style="font-size: 13px; color: var(--text-secondary);">${escapeHtml(place.address || '')}</p>
                ${place.mapsUri ? `<a href="${place.mapsUri}" target="_blank" style="display: inline-block; margin-top: 8px; color: var(--primary-color); font-size: 13px; font-weight: 600;">Get Directions →</a>` : ''}
            </div>
        `;
    }).join('');
}

async function showQRCode() {
    const modal = document.getElementById('qrModal');
    const container = document.getElementById('qrCodeContainer');
    const urlElement = document.getElementById('qrUrl');

    if (!modal || !container) return;

    modal.classList.remove('hidden');

    try {
        const response = await fetch(`${API_BASE}/qrcode`);
        const data = await response.json();

        if (data.success) {
            container.innerHTML = `<img src="${data.qrCode}" alt="QR Code" style="max-width: 100%; height: auto;">`;
            if (urlElement) {
                urlElement.textContent = data.url;
            }
        }
    } catch (error) {
        console.error('Error loading QR code:', error);
        container.innerHTML = '<p style="color: var(--error);">Failed to load QR code</p>';
    }
}

window.resetSession = function() {
    if (confirm('Are you sure you want to reset your session? All preferences and history will be lost.')) {
        localStorage.removeItem('askBuddyUserId');
        localStorage.removeItem('askBuddyConversationId');
        location.reload();
    }
};

// Utility functions
function escapeHtml(text) {
    if (typeof text !== 'string') return text;
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Service Worker for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable PWA
        // navigator.serviceWorker.register('/sw.js');
    });
}

console.log('🐕 Ask Buddy loaded successfully!');
