# 🎬 MyMovies - Ultimate Cinematic Experience

![Banner](https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=2070)

### Modern, Social, and Cinematic Movie Search Platform
Built with **React**, **Redux Toolkit**, **Supabase**, and **TMDB API**, MyMovies brings a premium dark-themed experience for movie enthusiasts. Search, discover, rate, and share your cinematic journey with friends in real-time.

---

## 🏗️ Project Structure

The project follows a **Feature-Based Architecture**, ensuring high modularity, scalability, and maintainable code.

```
MyMoviesReactApp/
├── src/
│   ├── app/                # Redux Store & Global Slice
│   │   ├── store/          # Store configuration (rootReducer)
│   │   └── appSlice.js     # Global states (Modal, Genres list)
│   ├── Features/           # Main business features
│   │   ├── Auth/           # Login, Sign-up, Protected routes logic
│   │   ├── home/           # Landing page, About section
│   │   ├── movies/         # TMDB interaction, Lists, Modals
│   │   ├── notifications/  # Social alerting system
│   │   ├── profile/        # User-specific logic & Reducers
│   │   └── search/         # Search input & logic
│   ├── layout/             # Layout components (Navbar, Footer, Main Container)
│   ├── pages/              # Page components (Routes)
│   │   ├── Profile/        # Dashboard, Settings, Public view
│   │   └── Timeline/       # Social feed components
│   ├── services/           # External API configurations
│   │   ├── tmdb.js         # The Movie Database client
│   │   └── supabase.js     # Supabase DB & Auth client
│   ├── ui/                 # Reusable UI Atoms & Molecules
│   ├── hooks/              # Custom React hooks (useNotifications, etc.)
│   └── utils/              # Helper functions
└── ... (Configs: Vite, Tailwind, ESLint)
```

---

## 🔄 Data Flows & Redux Architecture

The application uses **Redux Toolkit (RTK)** for centralized state management, enabling a predictable data flow across complex features.

### State Management Strategy
- **`app` slice**: Manages the global cinematic modal (opening movies by ID) and the static genres list used for tagging.
- **`auth` slice**: Manages the `user` session, `isAuthenticated` status, and local storage synchronization.
- **`movies` slice**: Stores trending movies, current search results, and paginated discover lists.
- **`profile` slice**: The heavy lifter—manages `watchedMovies`, `watchlist`, `friends`, `timelineActivities`, and user-specific recommendations.

### Typical Data Cycle
1. **Action**: User clicks a movie poster.
2. **Dispatch**: UI dispatches `openModalWithId(tmdbId)`.
3. **Thunk**: `fetchMovieDetailThunk` fetches data from TMDB service.
4. **Reducer**: Slice updates `selectedMovieDetails`.
5. **Selector**: `MovieDetailModal` re-renders with fresh data.
6. **Interaction**: User marks as "Watched" → `markAsWatchedThunk` updates Supabase and Redux state.

---

## 🛠️ Detailed Slices & Reducers

### 1. **Auth Slice (`AuthSlice.js`)**
Handles user lifecycle and persistence.
- **Thunks**: `signUpThunk`, `signInThunk`, `checkAuthSession`.
- **Reducers**: `logout` (clears DB session and localStorage), `clearError`.
- **Interactions**: Ensures users are redirected to the timeline upon successful login.

### 2. **Movies Slice (`moviesSlice.js`)**
The hub for all external movie browsing.
- **Thunks**: `fetchTrendingThunk`, `fetchSearchThunk`, `fetchMoviesByGenreThunk`.
- **Reducers**: `setSearchTerm`, `setSearchPage`, `setSelectedGenreId`.
- **Logic**: Implements "Search as you type" with a debounce mechanism in the UI.

### 3. **Profile Slice (`ProfileSlice.js`)**
Manages the social and personal aspect.
- **Lists**: Watched Movies, Watchlist, Friends list.
- **Timeline**: `fetchTimelineThunk` aggregates activities from friends only, creating a curated social feed.
- **Recommendations**: `fetchFriendRecommendationsThunk` suggests movies high-rated by your circle.
- **Actions**: `addFriend`, `acceptFriendRequest`, `removeFriend`.

---

## 📡 Services & Integrations

### **TMDB API (The Movie Database)**
Primary source for cinematic metadata.
- **Search**: Multi-search for titles.
- **Detail**: Fetches credits, videos, and full metadata.
- **Images**: Dynamic image URL generator (`getImageUrl`).

### **Supabase (Backend as a Service)**
Handles real-time social features and identity.
- **Table: `profiles`**: Extended user data (username, avatar, bio).
- **Table: `watched_movies`**: User's cinematic log.
- **Table: `friends`**: Bidirectional relationships.
- **Table: `notifications`**: Stores friendship and movie recommendation alerts.
- **Real-time**: Supabase listeners are used via `useNotifications` hook to show live toasts.

---

## 🏗️ Core Interaction Use Cases

### **The Cinematic Search**
- **Flow**: User types in `Navbar` → `SearchComponent` updates Redux `searchTerm` → `App.jsx` listens → Navigates to `/search` → `MovieList` renders results with skeleton loaders.

### **The Social Feed (Timeline)**
- **Flow**: User navigates to `/timeline` → Dispatches `fetchTimelineThunk` → Backend joins `watched_movies` with `profiles` of friends → Displays as vertical "Cinematic Posts".

### **Movie Interaction (Modal)**
- **Feature**: View details, trailers, and cast.
- **Engagement**: Users can rate (1-10) and review. These actions are "Upserted" to the Database, updating the global community stats.

---

## 📊 Data Types & Models

### **Profile Object**
```typescript
{
  id: string; // UUID (Supabase Auth)
  username: string;
  full_name?: string;
  avatar_url?: string;
  bio?: string;
  stats: {
    watched_count: number;
    friend_count: number;
  }
}
```

### **Movie Activity (Timeline Item)**
```typescript
{
  id: string;
  user_id: string;
  tmdb_id: string;
  movie_title: string;
  poster_path: string;
  rating: number;
  review: string;
  created_at: ISOString;
  friend: {
    username: string;
    avatar_url: string;
  }
}
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- TMDB API Key
- Supabase Project URL & Anon Key

### Installation
1. Clone the repository.
2. Create a `.env` file based on `.env.example`:
   ```env
   VITE_TMDB_API_KEY=your_tmdb_key
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. Install dependencies: `npm install`
4. Run locally: `npm run dev`

### Project Documenting
- **UI Components**: Follow the "Cinematic Dark" design system in `index.css`.
- **State Changes**: Always use Thunks for async operations and Slices for sync state.
- **Consistency**: Use `ShiningButton` for primary actions and `TrendingSwiper` for lists.

---

## 🎨 Best Practices
- **Atomic UI**: Reusable components reside in `src/ui`.
- **Lazy Loading**: All main routes (Timeline, Profile, Search) are lazy-loaded to optimize bundle size.
- **Error Handling**: Wrapped in a global `ErrorBoundary` with specific `InlineError` components for UI fragments.

---

*Developed with passion for cinema by Ahmed Mohamed Taha.*
