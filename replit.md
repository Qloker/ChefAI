# ChefAI - AI-Powered Recipe Generator

## Overview
ChefAI is an AI-powered recipe generation web application that allows users to interact with a chatbot interface to create custom recipes. Users can input text (dish names, ingredients, allergies, preferences) or upload images, and the AI generates structured recipes with ingredients, instructions, images, and tags.

## Tech Stack
- **Frontend**: React + TypeScript, Wouter (routing), TanStack Query, shadcn/ui components
- **Backend**: Express.js, Node.js
- **AI Integration**: OpenAI GPT-4o (recipe generation - optimized for speed)
- **Images**: Disabled (to save localStorage space)
- **Storage**: Browser localStorage (all data persists client-side)
- **Styling**: Tailwind CSS with warm orange/amber color scheme

## Key Features

### 1. Chat Interface (Main Page)
- Users can type recipe requests or upload images
- AI generates recipes with:
  - Title and description
  - Cooking time and servings
  - Ingredients list
  - Step-by-step instructions
  - Stock photo from Unsplash (automatically matched to recipe)
  - Tags for categorization
- All generated recipes are automatically saved to localStorage
- **Chat history persists** - conversations saved and restored on page reload
- **Clickable recipe cards** - recipes in chat link directly to catalog

### 2. Recipe Catalog ("Каталог")
- Displays all generated recipes in a grid layout
- Search functionality by recipe name
- Filter by tags (tags are clickable badges)
- Click on a recipe to view full details

### 3. Favorites System
- Heart icon to add/remove recipes from favorites
- Dedicated Favorites page showing all favorited recipes
- Favorites persist in localStorage

### 4. Mock Authentication
- Simple login/logout system
- User data stored in localStorage
- No password validation (demo mode)
- Username displayed in header when logged in

### 5. Localization (RU/EN)
- Language toggle between Russian and English
- All UI text translates dynamically

### 6. Dark Mode
- Theme toggle (light/dark)
- Preference persists in localStorage

## Data Storage

All data is stored in browser localStorage:
- `chef-ai-recipes`: Array of Recipe objects (max 50, auto-pruned)
- `chef-ai-favorites`: Array of recipe IDs
- `chef-ai-user`: User object (if logged in)
- `chef-ai-language`: Current language preference
- `chef-ai-theme`: Current theme preference
- `chef-ai-chat-history`: Chat history (max 100 messages, auto-pruned)

## Custom Events

The app uses custom events for real-time UI synchronization:
- `recipes-updated`: Dispatched when recipes are added/deleted
- `favorites-updated`: Dispatched when favorites are toggled
- `auth-changed`: Dispatched when user logs in/out

## API Endpoints

### POST /api/recipes/generate
Generates a recipe using OpenAI GPT-5
- **Request**: `{ prompt: string, imageData?: string }`
- **Response**: Recipe object with generated image

## Navigation Structure

- `/` - Chat Interface (main page)
- `/library` - Recipe Catalog ("Каталог")
- `/favorites` - Favorites page

## Recent Changes (2025-11-12)

1. Implemented complete data schema with Zod validation
2. Created localStorage service with custom event dispatching
3. Integrated OpenAI for recipe generation (multimodal - text + images)
4. Built ChatInterface with real API integration
5. Implemented favorites system with localStorage persistence
6. Added mock authentication with username display
7. Replaced all emojis with Lucide React icons per design guidelines
8. Fixed apiRequest helper to return typed JSON responses
9. Added 120-second client-side timeout for recipe generation
10. Added auth-changed event dispatching for real-time UI synchronization
11. Improved error handling to return 400 for validation errors and 500 for server errors
12. Verified end-to-end functionality with comprehensive playwright tests
13. **Replaced AI image generation with stock photos** - images automatically fetched from picsum.photos based on recipe title (no API key needed, deterministic seed-based images)
14. **Performance optimization** - switched from GPT-5 to GPT-4o reducing generation time from 20-30s to ~6-7s
15. **Persistent chat history** - conversations saved to localStorage with deduplication and auto-pruning (max 100 messages)
16. **Clickable recipe cards** - recipes in chat now link directly to library/catalog page
17. **Recipe caching** - optimized rendering performance to avoid repeated localStorage parsing
18. **Language-aware generation** - recipes now generate in the same language as the UI (RU/EN)
19. **Progress bar with timer** - visual feedback during recipe generation showing progress and estimated time remaining
20. **Fixed localStorage quota exceeded** - added 50 recipe limit with auto-pruning of oldest recipes
21. **Disabled image generation** - removed image URLs to save localStorage space and avoid quota errors
22. **Added placeholder images** - recipes without images now show a cute food logo placeholder
23. **Deep linking to recipes** - chat and library cards now link to /library/:id for shareable recipe URLs
24. **Auto-scroll to latest message** - chat automatically scrolls to the newest message when new messages arrive

## Testing Notes

- App uses development environment (no production database)
- Data persists in browser localStorage only
- Mock authentication requires any username (no validation)
- OpenAI integration uses Replit AI Integrations (no API key needed)
- Recipe generation takes ~6-7 seconds (GPT-4o processing time)
- Images disabled to save localStorage space
- Chat history persists with max 100 messages (auto-pruned)
- All features verified: recipe generation, localStorage persistence, favorites, authentication, chat history
- Supported models: gpt-4o (chat)

## Design Guidelines

- No emojis - use Lucide React icons only
- Warm orange/amber color scheme for food aesthetic
- Responsive design with mobile navigation
- All interactive elements have data-testid attributes for testing
