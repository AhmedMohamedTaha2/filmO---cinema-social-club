# 🍿 PopCorn Movies App

A cinematic social platform that transforms movie discovery into a shared social experience. Seamlessly integrates TMDB's vast movie database with real-time social features powered by Supabase, enabling movie enthusiasts to discover films, track viewing history, rate movies, connect with friends, and build their cinematic identity.

**Live Demo:** _[Add deployment link here]_  
**Project Status:** 🚀 Active Development (Phase 5)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [API Integration](#api-integration)
- [Architecture & State Management](#architecture--state-management)
- [Usage Guide](#usage-guide)
- [Scripts](#scripts)
- [Database Schema](#database-schema)
- [Security & Authentication](#security--authentication)
- [Performance Optimizations](#performance-optimizations)
- [Known Issues & Future Improvements](#known-issues--future-improvements)
- [Contributing](#contributing)

---

## 🎯 Overview

**PopCorn Movies App** is not a simple movie search tool—it's a complete social ecosystem for cinema lovers. The platform connects users through shared movie interests, real-time notifications, cinematic profiles, and a live activity feed showing what friends are watching.

### Key Value Propositions

1. **Discovery Engine** - Debounced real-time search with advanced filters (genre, rating, year) powered by TMDB API
2. **Social Timeline** - Live feed displaying friends' activities: ratings, watched films, watchlist additions
3. **Cinematic Profile** - Personal statistics dashboard with favorite genres, total watch hours, and achievement badges
4. **Friend Network** - Send, accept, decline friend requests with live notification badges
5. **Watchlist & History** - Track movies to watch later and maintain a complete viewing history
6. **Movie Details** - Comprehensive information including cast, crew, trailers, ratings, and AI-powered summaries

### Target Audience

- **Casual Movie Watchers** - Users who want to log and remember films they've seen
- **Cinephiles** - Film enthusiasts seeking deep statistics and taste-sharing capabilities
- **Friend Groups** - Communities coordinating what to watch next together
- **Social Movie Enthusiasts** - People who enjoy sharing their viewing preferences and discovering based on friends' tastes

---

## ✨ Features

### 1. **Authentication & User Management**

- Email/password-based authentication via Supabase Auth
- Automatic user profile creation with default avatar generation
- Persistent session management across page reloads
- Secure logout functionality
- Protected routes for authenticated-only features

### 2. **Movie Discovery**

- **Trending Movies Grid** - Homepage showcase of currently popular films with pagination
- **Advanced Search** - Debounced search bar for real-time movie lookups (prevents API throttling)
- **Genre Filtering** - Filter movies by genre categories
- **Movie Details Modal** - Rich modal displaying:
  - Movie poster, title, overview, release date
  - Runtime, budget, revenue information
  - IMDB rating and vote counts
  - Cast and crew information
  - Embedded trailers (YouTube)
  - AI-powered summaries (Gemini API integration)

### 3. **Personal Watchlist**

- Add movies to personal watchlist for later viewing
- Remove movies from watchlist
- Persistent storage in Supabase
- Visual indicators showing watchlist status in movie cards

### 4. **Watch History & Statistics**

- Automatic logging when marking movies as watched
- Cinematic stats dashboard showing:
  - Total movies watched
  - Total watch time (hours calculated)
  - Favorite genres chart
  - Watch streaks and badges
- Detailed watched list with timestamps
- Filter watched movies by year or genre

### 5. **Social Features**

- **Friend Management**
  - Send friend requests to other users
  - Accept/decline incoming friend requests
  - View friends list with profile links
  - Remove friends
  - Track pending requests

- **Real-time Activity Feed**
  - Subscribe to friends' movie activities in real-time
  - See when friends watch, rate, or add movies to watchlist
  - Live updates using Supabase subscriptions

- **Notifications**
  - Friend request notifications
  - Movie activity notifications
  - Unread notification badges with count
  - Mark individual or all notifications as read
  - Real-time notification delivery

### 6. **User Profiles**

- Customizable user profiles with:
  - Avatar (default or custom)
  - Username
  - Bio/about section
  - Watch statistics
  - Favorite genres
  - Friends count

- **Profile Viewing**
  - View other users' profiles
  - See their watch history
  - View their statistics
  - Connect as friends from profile

### 7. **Cinematic Experience**

- Smooth animations and transitions using Framer Motion and GSAP
- Hero section with gradient overlays and parallax effects
- Skeleton loading cards for better perceived performance
- Error states with retry functionality
- Responsive design across all device sizes
- Arabic & English language support

---

## 🛠️ Tech Stack

### Frontend Framework

| Technology       | Version | Purpose                                                 |
| ---------------- | ------- | ------------------------------------------------------- |
| **React**        | ^19.2.4 | UI library with latest hooks and concurrent features    |
| **Vite**         | ^7.3.1  | Lightning-fast build tool with HMR                      |
| **React Router** | ^7.13.1 | Client-side routing with nested routes and lazy loading |
| **React DOM**    | ^19.2.4 | React rendering to DOM                                  |

### State Management

| Technology        | Version | Purpose                                         |
| ----------------- | ------- | ----------------------------------------------- |
| **Redux Toolkit** | ^2.11.2 | Predictable global state management with slices |
| **React-Redux**   | ^9.2.0  | React bindings for Redux with hooks             |

### Styling & Animation

| Technology            | Version  | Purpose                                        |
| --------------------- | -------- | ---------------------------------------------- |
| **Tailwind CSS**      | ^4.2.1   | Utility-first CSS framework                    |
| **@tailwindcss/vite** | ^4.2.1   | Vite plugin for Tailwind processing            |
| **Framer Motion**     | ^12.35.2 | React animation library for smooth transitions |
| **GSAP**              | ^3.14.2  | Professional animation library (GreenSock)     |
| **Lucide React**      | ^0.577.0 | Beautiful icon library                         |

### Backend & Database

| Technology                | Version | Purpose                                            |
| ------------------------- | ------- | -------------------------------------------------- |
| **Supabase**              | ^2.99.1 | PostgreSQL database, Auth, Real-time subscriptions |
| **@supabase/supabase-js** | ^2.99.1 | Official Supabase JavaScript client                |

### API Integration

| Technology               | Version | Purpose                         |
| ------------------------ | ------- | ------------------------------- |
| **Axios**                | ^1.13.6 | HTTP client with interceptors   |
| **TMDB API**             | v3      | Movie database with 500K+ films |
| **Google Generative AI** | ^0.24.1 | Gemini API for AI summaries     |

### UI & Utilities

| Technology            | Version | Purpose                       |
| --------------------- | ------- | ----------------------------- |
| **React Hot Toast**   | ^2.6.0  | Toast notifications           |
| **@preline/collapse** | ^4.1.2  | Accessible collapse component |

### Development Tools

| Technology               | Version | Purpose                          |
| ------------------------ | ------- | -------------------------------- |
| **ESLint**               | ^9.39.1 | Code quality linting             |
| **@vitejs/plugin-react** | ^5.1.1  | React Fast Refresh for Vite      |
| **TypeScript Types**     | ^19.2.7 | Type definitions for development |

---

## 📁 Project Structure

```
PopCornMoviesApp/
├── public/                          # Static assets served directly
│   └── favicon.svg
│
├── src/
│   ├── app/                         # Redux store configuration
│   │   ├── rootReducer.js          # Combines all slices
│   │   └── store.js                # Redux store setup with middleware
│   │
│   ├── features/                    # Feature-based modules (organized by domain)
│   │   ├── auth/                   # Authentication feature
│   │   │   ├── AuthForm.jsx        # Login/signup form component
│   │   │   ├── authSlice.js        # Redux slice for auth state
│   │   │   └── useAuth.js          # Custom hook for auth logic
│   │   │
│   │   ├── movies/                 # Movies discovery feature
│   │   │   ├── HeroBanner.jsx      # Hero section with parallax
│   │   │   ├── MovieCard.jsx       # Individual movie card component
│   │   │   ├── MovieModal.jsx      # Movie details modal
│   │   │   ├── moviesSlice.js      # Redux slice for movies state
│   │   │   ├── SearchBar.jsx       # [EMPTY - pending implementation]
│   │   │   └── TrendingGrid.jsx    # Grid layout for trending movies
│   │   │
│   │   ├── profile/                # User profile feature
│   │   │   ├── CinematicStats.jsx  # Statistics dashboard
│   │   │   ├── ProfilePage.jsx     # Main profile view
│   │   │   ├── profileSlice.js     # Redux slice for profile state
│   │   │   └── WatchedList.jsx     # List of watched movies
│   │   │
│   │   └── social/                 # Social features (friends, feed, notifications)
│   │       ├── ActivityFeed.jsx    # Real-time activity timeline
│   │       ├── FriendsList.jsx     # Friends management
│   │       ├── NotificationBell.jsx # Notification UI component
│   │       └── socialSlice.js      # Redux slice for social state
│   │
│   ├── hooks/                       # Reusable custom React hooks
│   │   ├── useAuth.js              # Authentication state hook
│   │   ├── useDebounce.js          # Debounce hook for search
│   │   ├── useNotifications.js     # Notifications logic hook
│   │   └── useRealtime.js          # Supabase real-time subscriptions
│   │
│   ├── pages/                       # Page components (route targets)
│   │   ├── HomePage.jsx            # Landing page with hero + trending
│   │   ├── DiscoverPage.jsx        # Advanced search & discovery
│   │   ├── MovieDetailPage.jsx     # Full-page movie detail view
│   │   ├── ProfilePage.jsx         # User profile page
│   │   ├── FriendsPage.jsx         # Friend management page
│   │   ├── FeedPage.jsx            # Social feed timeline
│   │   ├── WatchlistPage.jsx       # Watchlist management
│   │   ├── HistoryPage.jsx         # Watch history page
│   │   ├── AuthPage.jsx            # Authentication (login/signup)
│   │   ├── SearchPrompt.jsx        # Search interface
│   │   └── NoMovieFounded.jsx      # 404-style page for no results
│   │
│   ├── router/                      # Routing configuration
│   │   ├── AppRouter.jsx           # Main router with lazy loading
│   │   └── ProtectedRoute.jsx      # HOC for authenticated routes
│   │
│   ├── services/                    # API & external service integrations
│   │   ├── authService.js          # Supabase authentication
│   │   ├── supabaseClient.js       # Supabase client initialization
│   │   ├── tmdbApi.js              # TMDB API wrapper
│   │   ├── moviesService.js        # Movie-related Supabase queries
│   │   ├── socialService.js        # Friend & activity Supabase queries
│   │   └── geminiService.js        # Google Gemini AI integration
│   │
│   ├── ui/                          # Atomic Design System components
│   │   ├── atoms/                  # Primitive, single-responsibility components
│   │   │   ├── Avatar.jsx          # User avatar component [ORPHAN]
│   │   │   ├── Badge.jsx           # Badge component [ORPHAN]
│   │   │   ├── Button.jsx          # Button component [ORPHAN]
│   │   │   ├── GridMotion.jsx      # Grid animation wrapper
│   │   │   ├── Input.jsx           # Form input component [ORPHAN]
│   │   │   ├── MenuButton.jsx      # Menu toggle button
│   │   │   ├── Pagination.jsx      # Pagination controls
│   │   │   ├── RotatingText.jsx    # Animated text rotation
│   │   │   ├── Search.jsx          # Search input
│   │   │   ├── SkeletonCard.jsx    # Loading skeleton
│   │   │   ├── StarRating.jsx      # Star rating component [ORPHAN]
│   │   │   └── _archive/           # Deprecated components
│   │   │
│   │   ├── molecules/              # Composite components (combinations of atoms)
│   │   │   ├── AboutSection.jsx    # About/info section
│   │   │   ├── ErrorState.jsx      # Error boundary component
│   │   │   ├── GenreFilter.jsx     # Genre filtering controls
│   │   │   ├── HeroSection.jsx     # [NOTE: Casing inconsistency]
│   │   │   ├── Modal.jsx           # Modal wrapper component
│   │   │   ├── Navbar.jsx          # Main navigation bar
│   │   │   ├── NotificationBell.jsx # Notification UI
│   │   │   ├── ProgressBar.jsx     # Progress visualization [ORPHAN]
│   │   │   ├── RatingModal.jsx     # Movie rating modal
│   │   │   ├── RightPanel.jsx      # Side panel layout
│   │   │   └── Sidebar.jsx         # Side navigation
│   │   │
│   │   └── layouts/                # Page layout wrappers
│   │       ├── DiscoverLayout.jsx  # Discover page layout
│   │       ├── MainLayout.jsx      # Global layout wrapper
│   │       └── ScrollWrapper.jsx   # Scroll container with styling
│   │
│   ├── utils/                       # Utility functions
│   │   ├── calcWatchTime.js        # Calculate total watch hours
│   │   ├── formatDate.js           # Date formatting utilities
│   │   ├── imgUrl.js               # Image URL building
│   │   └── useDebounce.js          # Debounce utility
│   │
│   ├── assets/                      # Static images, videos, etc.
│   │
│   ├── App.jsx                      # Root component with Redux setup
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global styles & Tailwind directives
│
├── tools/                           # Development scripts
│   └── check-motion-imports.js      # Motion library import validator
│
├── .env.local                       # Environment variables (⚠️ DO NOT COMMIT)
├── .eslintrc.js                     # ESLint configuration
├── eslint.config.js                 # Modern ESLint flat config
├── vite.config.js                   # Vite build configuration
├── tailwind.config.js               # [EXPECTED] Tailwind configuration
├── package.json                     # Project dependencies & scripts
├── package-lock.json                # Locked dependency versions
├── index.html                       # HTML entry point
├── README.md                        # This file
├── Technical_Component_Feature_Map.md # Detailed component mapping
├── Ai Guiding instructions/
│   └── MyMovies_SOP.md             # Complete development SOP
└── vite.config.js                   # Vite bundling & optimization config
```

### Architecture Notes

The project follows a **Feature-Based Folder Structure** pattern:

- Each feature (auth, movies, social, profile) is self-contained
- Each feature includes components, Redux slices, and service calls
- Shared primitives and utilities live in `/ui`, `/hooks`, and `/utils`
- This pattern eliminates circular dependencies and enables independent feature development

---

## 🎨 Design System

### Color Palette

#### Core Colors

| Role           | Hex       | Usage                          | Notes                            |
| -------------- | --------- | ------------------------------ | -------------------------------- |
| **Background** | `#020617` | Root background, page wrappers | Deep space blue                  |
| **Surface**    | `#0F172A` | Cards, modals, panels          | Slightly lighter than background |
| **Border**     | `#1E293B` | Dividers, subtle borders       | Subdued contrast                 |

#### Brand Colors

| Role                    | Hex       | Usage                              | RGB          |
| ----------------------- | --------- | ---------------------------------- | ------------ |
| **Primary Green**       | `#10B981` | Buttons, active states, highlights | 16, 185, 129 |
| **Primary Green Light** | `#34D399` | Hover states, glows                | 52, 211, 153 |
| **Neon Glow**           | `#00FFAB` | Special badges, callouts           | 0, 255, 171  |

#### Typography Colors

| Role          | Hex       | Usage                    | Notes      |
| ------------- | --------- | ------------------------ | ---------- |
| **Heading**   | `#F8FAFC` | H1-H3, titles            | Near white |
| **Body Text** | `#94A3B8` | Paragraphs, descriptions | Slate 400  |
| **Muted**     | `#64748B` | Dates, secondary info    | Slate 500  |

#### Status & Feedback

| State             | Hex       | Usage                            |
| ----------------- | --------- | -------------------------------- |
| **Success**       | `#059669` | Confirmations, friend accepted   |
| **Error**         | `#EF4444` | Errors, warnings, delete actions |
| **Warning**       | `#F59E0B` | Spoilers, beta features          |
| **Info**          | `#3B82F6` | Notifications, info badges       |
| **Star Active**   | `#FACC15` | Filled rating stars              |
| **Star Inactive** | `#334155` | Empty rating stars               |

#### Gradients & Effects

```css
--primary-gradient: linear-gradient(to right, #10b981, #3b82f6);
--dark-overlay: linear-gradient(to top, #020617 0%, transparent 100%);
--glassy-green: rgba(16, 185, 129, 0.1);
--green-glow: 0 0 20px rgba(16, 185, 129, 0.3);
--soft-black-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
```

### Typography

| Element   | Font               | Size    | Weight | Tracking |
| --------- | ------------------ | ------- | ------ | -------- |
| **H1**    | Readex Pro / Inter | 3xl-5xl | 900    | -0.05em  |
| **H2**    | Readex Pro / Inter | 2xl-4xl | 800    | -0.025em |
| **H3**    | Readex Pro / Inter | xl-2xl  | 700    | -0.01em  |
| **Body**  | Readex Pro / Inter | base    | 500    | normal   |
| **Small** | Readex Pro / Inter | sm      | 400    | normal   |

**Font Family Stack:** `"Readex Pro", "Inter", sans-serif`

### Spacing Scale

Tailwind's default spacing scale is used:

- `4px` (base unit) = `1` in Tailwind
- Common: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64`
- Used in padding, margins, gaps

### Component Styling Philosophy

1. **Dark Mode by Default** - All components are dark-themed
2. **Green Accent** - Primary color #10B981 used for CTAs and active states
3. **High Contrast** - Text is always readable against backgrounds
4. **Smooth Transitions** - All interactions use 300ms ease transitions
5. **Responsive Design** - Mobile-first, scaling up to 2K displays

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x or **pnpm** >= 8.x
- **Git** for version control

### Environment Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/PopCornMoviesApp.git
   cd PopCornMoviesApp
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or with pnpm
   pnpm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the project root:

   ```env
   # Supabase Configuration
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here

   # TMDB API Configuration
   VITE_TMDB_API_KEY=your-tmdb-api-key
   VITE_TMDB_BASE_URL=https://api.themoviedb.org/3

   # Google Gemini API
   VITE_GEMINI_API_KEY=your-gemini-api-key
   ```

   **⚠️ IMPORTANT:** Never commit `.env.local` to version control!

4. **Start development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

5. **Verify setup**
   - Check ESLint: `npm run lint`
   - Build for production: `npm run build`
   - Preview production build: `npm run preview`

### Obtaining API Keys

#### TMDB API Key

1. Visit https://www.themoviedb.org/settings/api
2. Register/Login to TMDB
3. Create a new API application
4. Copy your API Key v3 (auth token)

#### Supabase Setup

1. Create account at https://supabase.com
2. Create a new project
3. Go to Settings → API
4. Copy Project URL and anon key
5. Set up tables (see Database Schema section)

#### Google Gemini API

1. Visit https://ai.google.dev
2. Create API key for Gemini
3. Enable billing and generative AI API

---

## 🔌 API Integration

### TMDB API (The Movie Database)

**Endpoint Base:** `https://api.themoviedb.org/3`

#### Implemented Endpoints

| Method | Endpoint               | Usage                  | Return                             |
| ------ | ---------------------- | ---------------------- | ---------------------------------- |
| `GET`  | `/trending/movie/week` | Fetch trending movies  | Array of movies + pagination       |
| `GET`  | `/search/movie`        | Search by query string | Matching movies + pagination       |
| `GET`  | `/movie/{id}`          | Get movie details      | Full movie object with cast/videos |
| `GET`  | `/movie/{id}/videos`   | Get trailers/clips     | Array of video objects             |
| `GET`  | `/movie/{id}/credits`  | Get cast & crew        | Cast, crew, guest stars            |
| `GET`  | `/genre/movie/list`    | Get genres             | All available genre options        |

**Image Base URL:** `https://image.tmdb.org/t/p/{size}{path}`

- Available sizes: `w92`, `w154`, `w185`, `w342`, `w500`, `w780`, `original`
- Default used: `w500`

### Supabase Integration

Supabase provides:

- **Authentication** - Email/password auth with JWT tokens
- **Database** - PostgreSQL with real-time subscriptions
- **Real-time Channels** - WebSocket-based live updates
- **Storage** - File storage for user avatars

### Google Gemini API

Used for AI-powered movie summaries and recommendations.

---

## 🏗️ Architecture & State Management

### Redux Store Structure

The Redux store is organized by feature domains using Redux Toolkit:

- **Movies** - Movie search, trending, genres, details
- **Auth** - User authentication and session management
- **Social** - Friends, activities, notifications
- **Profile** - User profile, watch history, statistics

### Data Flow

```
User Action → React Component → Redux Thunk → API Service → Reducer → State Update → Component Re-render
```

---

## 📦 Scripts

### Development

```bash
npm run dev          # Start Vite dev server with HMR
npm run build        # Build optimized production bundle
npm run preview      # Preview production build locally
npm run lint         # Check code quality with ESLint
```

---

## 🐛 Known Issues & Future Improvements

### Known Issues

1. **SearchBar Component Empty** - Pending implementation
2. **Orphaned UI Components** - Avatar, Badge, Button, Input, StarRating not integrated
3. **Casing Inconsistencies** - Some component files use incorrect naming
4. **Cross-Feature Communication** - Some direct imports between features (should use Redux)
5. **No Tailwind Config File** - Colors defined in index.css but not in Tailwind config

### Planned Features

- [ ] Movie recommendations based on viewing history
- [ ] User ratings and reviews
- [ ] Movie clubs / Group watchlists
- [ ] Watch party / Synchronized viewing
- [ ] Mobile app (React Native)
- [ ] Advanced search filters (director, actor, etc.)
- [ ] Personalized dashboard recommendations

---

## 🤝 Contributing

1. Fork and clone the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Install dependencies: `npm install`
4. Start dev server: `npm run dev`
5. Make your changes
6. Run linter: `npm run lint`
7. Commit: `git commit -m "feat: Add amazing feature"`
8. Push and create Pull Request

### Code Style

- Use functional components with hooks
- Follow ESLint rules
- Keep components small (~200 lines max)
- Use Redux slices for state management
- Import order: React → Libraries → Local files

---

## 📄 License

This project is licensed under the MIT License.

---

## 📞 Support

- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Use GitHub Discussions for feature requests
- **Email**: [Add contact email]
- **Discord**: [Add Discord server link]

---

## 🙏 Acknowledgments

- **TMDB** - Comprehensive movie database
- **Supabase** - Backend infrastructure and real-time features
- **Google** - Gemini API for AI summaries
- **Vercel & Vite Team** - Build tooling excellence
- **React Team** - Latest React features
- **Community** - All contributors and users

---

**Last Updated:** April 2026  
**Version:** 1.0.0  
**Maintainer:** [Add your name]

Happy coding! 🍿🎬
