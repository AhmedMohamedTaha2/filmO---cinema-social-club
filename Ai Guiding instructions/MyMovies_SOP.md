**🎬 MyMovies Platform**

**Standard Operating Procedure**

*Complete Build Guide --- React.js · Redux · Supabase · TMDB API*

Document Version 1.0 • 2025

> \\\*\\\*📋 Table of Contents\\\*\\\*

1\. Project Overview \& Vision

2\. Tech Stack \& Architecture

3\. Design System \& Color Palette

4\. Project Structure \& File Layout

5\. Environment Setup \& Prerequisites

6\. Phase 1 --- Foundation \& Infrastructure

7\. Phase 2 --- Movies Engine (TMDB Integration)

8\. Phase 3 --- Authentication \& User Profiles

9\. Phase 4 --- Social Engine \& Real-time Features

10\. Phase 5 --- UI Polish \& Cinematic Experience

11\. Redux Store Architecture

12\. Supabase Database Schema

13\. API Service Layer

14\. Component Library (Atomic Design)

15\. Routing Map

16\. Environment Variables Reference

17\. Deployment Checklist

18\. Testing Strategy

**1. Project Overview \& Vision**

MyMovies is a cinematic social platform that fuses the massive TMDB movie database with a real-time social layer powered by Supabase. It is NOT a simple search engine --- it is a place where movie lovers build a cinematic identity, track their viewing history, rate films, discover what friends are watching, and maintain an ever-growing watchlist.

**Core Value Propositions**

* **Discovery Engine:** Debounced real-time search + advanced filters (genre, rating, year) backed by TMDB.
* **Social Timeline:** A live feed showing friends' activity --- ratings, watched films, watchlist additions.
* **Cinematic Profile:** Personal stats, favorite genres chart, total watch hours, and badge system.
* **Friend Network:** Send / accept / decline friend requests with live notification badges.

**Target Users**

* Casual movie watchers who want to log and remember what they've seen.
* Cinephiles who want deep stats and the ability to share their taste.
* Friend groups who want to coordinate what to watch next together.

**2. Tech Stack \& Architecture**

|**Layer**|**Technology**|**Purpose**|
|-|-|-|
|Frontend Framework|React.js 18 + Vite|Fast HMR, modern JSX transform|
|Styling|Tailwind CSS v3|Utility-first, custom config for palette|
|State Management|Redux Toolkit (RTK)|Slices, Thunks, RTK Query|
|HTTP Client|Axios|Interceptors, base URLs, auth headers|
|Routing|React Router v6|Nested routes, loaders, guards|
|Backend / DB|Supabase (PostgreSQL)|Auth, RLS, real-time subscriptions|
|Movie Data|TMDB API v3|Movies, genres, images, trending|
|AI Integration|Google Gemini API|Smart recommendations, summaries|
|Package Manager|npm / pnpm|Dependency management|
|Build Tool|Vite 5|Optimised prod bundles|
|Deployment|Vercel / Netlify|CI/CD, environment variables|

**Architecture Pattern: Feature-Based Folder Structure**

Each feature (auth, movies, social, profile) is self-contained with its own Redux slice, components, hooks, and service calls. Shared primitives live in /ui and /hooks.

> \\\_This pattern prevents circular dependencies and makes it trivial to add or remove features without touching unrelated code.\\\_

**3. Design System \& Color Palette**

**Base \& Surface Colors**

|**Role**|**Hex Value**|**Usage**|
|-|-|-|
|Background (Main)|#020617|Root background --- deep space blue|
|Surface (Cards)|#0F172A|Cards, modals, side panels|
|Border / Divider|#1E293B|Subtle borders between sections|

**Brand \& Action Colors**

|**Role**|**Hex Value**|**Usage**|
|-|-|-|
|Primary Green|#10B981|Primary buttons, active states, links|
|Secondary Green|#34D399|Hover states, glowing accents|
|Neon Glow|#00FFAB|Special callout badges, highlights|

**Typography Colors**

|**Role**|**Hex Value**|**Usage**|
|-|-|-|
|Heading / Title|#F8FAFC|All H1--H3, modal titles|
|Body Text|#94A3B8|Paragraphs, descriptions|
|Muted / Sub-title|#64748B|Dates, secondary info|
|Brand Text|#10B981|Logo text, highlighted keywords|

**Status \& Feedback Colors**

|**State**|**Hex Value**|**Usage**|
|-|-|-|
|Success|#059669|Confirmations, friend accepted|
|Error|#EF4444|Form errors, delete warnings|
|Warning|#F59E0B|Spoiler alerts, beta features|
|Info|#3B82F6|Notification badges, tooltips|
|Star Active|#FACC15|Rating stars --- filled|
|Star Inactive|#334155|Rating stars --- empty|

**Gradients \& Shadows (Tailwind Custom Tokens)**

> // tailwind.config.js --- extend theme
>
> primaryGradient: \\\\"linear-gradient(to right, \\\\#10B981, \\\\#3B82F6)\\\\"
>
> darkOverlay: \\\\"linear-gradient(to top, \\\\#020617 0%, transparent 100%)\\\\"
>
> glassyGreen: \\\\"rgba(16, 185, 129, 0.1)\\\\"
>
> greenGlow: \\\\"0 0 20px rgba(16, 185, 129, 0.3)\\\\"
>
> softBlackShadow: \\\\"0 10px 15px -3px rgba(0,0,0,0.5)\\\\"

**4. Project Structure \& File Layout**

Every folder has a single responsibility. Do not place business logic in UI components.

> my-movies/
>
> ├── public/
>
> │ └── favicon.svg
>
> ├── src/
>
> │ ├── app/
>
> │ │ ├── store.js ← Redux store configuration
>
> │ │ └── rootReducer.js ← Combined reducers
>
> │ ├── features/
>
> │ │ ├── auth/
>
> │ │ │ ├── authSlice.js
>
> │ │ │ ├── AuthForm.jsx
>
> │ │ │ └── useAuth.js
>
> │ │ ├── movies/
>
> │ │ │ ├── moviesSlice.js
>
> │ │ │ ├── MovieCard.jsx
>
> │ │ │ ├── MovieModal.jsx
>
> │ │ │ ├── SearchBar.jsx
>
> │ │ │ └── TrendingGrid.jsx
>
> │ │ ├── profile/
>
> │ │ │ ├── profileSlice.js
>
> │ │ │ ├── ProfilePage.jsx
>
> │ │ │ ├── WatchedList.jsx
>
> │ │ │ └── CinematicStats.jsx
>
> │ │ └── social/
>
> │ │ ├── socialSlice.js
>
> │ │ ├── FriendsList.jsx
>
> │ │ ├── ActivityFeed.jsx
>
> │ │ └── NotificationBell.jsx
>
> │ ├── services/
>
> │ │ ├── tmdbApi.js ← All TMDB Axios calls
>
> │ │ ├── supabaseClient.js ← Supabase instance
>
> │ │ ├── authService.js ← Login/signup/logout
>
> │ │ ├── moviesService.js ← Watched, watchlist DB ops
>
> │ │ ├── socialService.js ← Friends, notifications
>
> │ │ └── geminiService.js ← Gemini AI calls
>
> │ ├── ui/
>
> │ │ ├── atoms/
>
> │ │ │ ├── Button.jsx
>
> │ │ │ ├── Input.jsx
>
> │ │ │ ├── Avatar.jsx
>
> │ │ │ ├── Badge.jsx
>
> │ │ │ ├── StarRating.jsx
>
> │ │ │ └── SkeletonCard.jsx
>
> │ │ └── molecules/
>
> │ │ ├── Navbar.jsx
>
> │ │ ├── Sidebar.jsx
>
> │ │ ├── Modal.jsx
>
> │ │ ├── GenreFilter.jsx
>
> │ │ └── ProgressBar.jsx
>
> │ ├── hooks/
>
> │ │ ├── useAuth.js
>
> │ │ ├── useDebounce.js
>
> │ │ ├── useNotifications.js
>
> │ │ └── useRealtime.js
>
> │ ├── pages/
>
> │ │ ├── HomePage.jsx
>
> │ │ ├── DiscoverPage.jsx
>
> │ │ ├── ProfilePage.jsx
>
> │ │ ├── FriendsPage.jsx
>
> │ │ └── MovieDetailPage.jsx
>
> │ ├── router/
>
> │ │ ├── AppRouter.jsx
>
> │ │ └── ProtectedRoute.jsx
>
> │ ├── utils/
>
> │ │ ├── formatDate.js
>
> │ │ ├── calcWatchTime.js
>
> │ │ └── imgUrl.js ← TMDB image URL builder
>
> │ ├── App.jsx
>
> │ └── main.jsx
>
> ├── .env
>
> ├── tailwind.config.js
>
> ├── vite.config.js
>
> └── package.json

**5. Environment Setup \& Prerequisites**

**5.1 Required Accounts**

* TMDB Account → https://www.themoviedb.org → API key (v3 auth)
* Supabase Account → https://supabase.com → New project → copy URL + anon key
* Google AI Studio → https://aistudio.google.com → Generate Gemini API key
* Vercel or Netlify account for deployment

**5.2 Node.js \& Package Setup**

> \\\\# Ensure Node \\\\>= 18
>
> node -v
>
> \\\\# Create Vite project
>
> npm create vite@latest my-movies \\\\-- \\\\--template react
>
> cd my-movies
>
> \\\\# Install all dependencies
>
> npm install axios react-router-dom @reduxjs/toolkit react-redux
>
> npm install @supabase/supabase-js
>
> npm install -D tailwindcss postcss autoprefixer
>
> npx tailwindcss init -p

**5.3 Environment Variables (.env)**

> \\\_Never commit .env to git. Add .env to .gitignore immediately.\\\_
>
> VITE\\\_TMDB\\\_API\\\_KEY=your\\\_tmdb\\\_v3\\\_key\\\_here
>
> VITE\\\_TMDB\\\_BASE\\\_URL=https://api.themoviedb.org/3
>
> VITE\\\_TMDB\\\_IMG\\\_URL=https://image.tmdb.org/t/p/w500
>
> VITE\\\_SUPABASE\\\_URL=https://xxxx.supabase.co
>
> VITE\\\_SUPABASE\\\_ANON\\\_KEY=eyJhbGc\\\\...
>
> VITE\\\_GEMINI\\\_API\\\_KEY=AIza\\\\...

**5.4 Tailwind Configuration**

> // tailwind.config.js
>
> export default {
>
> content: \\\\\\\[\\\\"./index.html\\\\", \\\\"./src/\\\\\\\*\\\\\\\*/\\\\\\\*.{js,jsx}\\\\"\\\\],
>
> theme: {
>
> extend: {
>
> colors: {
>
> bg: \\\\"#020617\\\\",
>
> surface: \\\\"#0F172A\\\\",
>
> border: \\\\"#1E293B\\\\",
>
> primary: \\\\"#10B981\\\\",
>
> secondary:\\\\"#34D399\\\\",
>
> neon: \\\\"#00FFAB\\\\",
>
> muted: \\\\"#64748B\\\\",
>
> },
>
> boxShadow: {
>
> \\\\"green-glow\\\\": \\\\"0 0 20px rgba(16,185,129,0.3)\\\\",
>
> \\\\"card\\\\": \\\\"0 10px 15px -3px rgba(0,0,0,0.5)\\\\",
>
> },
>
> },
>
> },
>
> }

**6. Phase 1 --- Foundation \& Infrastructure**

> \\\*\\\*🏗️ Goal: Running app with layout, routing, and Supabase connected\\\*\\\*

**6.1 Redux Store Setup**

> // src/app/store.js
>
> import { configureStore } from \\\\"@reduxjs/toolkit\\\\"
>
> import authReducer from \\\\"../features/auth/authSlice\\\\"
>
> import moviesReducer from \\\\"../features/movies/moviesSlice\\\\"
>
> import profileReducer from \\\\"../features/profile/profileSlice\\\\"
>
> import socialReducer from \\\\"../features/social/socialSlice\\\\"
>
> export const store = configureStore({
>
> reducer: { auth, movies: moviesReducer, profile: profileReducer, social: socialReducer },
>
> })

**6.2 Supabase Client**

> // src/services/supabaseClient.js
>
> import { createClient } from \\\\"@supabase/supabase-js\\\\"
>
> export const supabase = createClient(
>
> import.meta.env.VITE\\\_SUPABASE\\\_URL,
>
> import.meta.env.VITE\\\_SUPABASE\\\_ANON\\\_KEY
>
> )

**6.3 Base Layout Components**

* **Navbar.jsx:** Logo, nav links (Movies, Series, TV Shows, Kids), search icon, notifications bell, user avatar dropdown.
* **Sidebar.jsx:** Menu section (Home, Discover, Coming Soon), Library section (Watch Later, History, Liked, Top Rated), General section (Settings, Help, Logout).
* **Layout.jsx:** Wrapper that combines Sidebar + main content area with correct CSS Grid layout.
* **RightPanel.jsx:** New Trailers, Genres filter, Media Services logos, Friends list --- fixed right column.

**6.4 React Router Setup**

> // src/router/AppRouter.jsx
>
> import { createBrowserRouter, RouterProvider } from \\\\"react-router-dom\\\\"
>
> const router = createBrowserRouter(\\\\\\\[
>
> { path: \\\\"/\\\\", element: \\\\<Layout /\\\\>, children: \\\\\\\[
>
> { index: true, element: \\\\<HomePage /\\\\> },
>
> { path: \\\\"discover\\\\", element: \\\\<DiscoverPage /\\\\> },
>
> { path: \\\\"movie/:id\\\\", element: \\\\<MovieDetailPage /\\\\> },
>
> { path: \\\\"profile/:userId\\\\", element: \\\\<ProtectedRoute\\\\>\\\\<ProfilePage /\\\\>\\\\</ProtectedRoute\\\\> },
>
> { path: \\\\"friends\\\\", element: \\\\<ProtectedRoute\\\\>\\\\<FriendsPage /\\\\>\\\\</ProtectedRoute\\\\> },
>
> \\\\]},
>
> { path: \\\\"/auth\\\\", element: \\\\<AuthPage /\\\\> },
>
> \\\\])

**Phase 1 Checklist**

|**Task / Deliverable**|**Phase**|**Notes**|
|-|-|-|
|Vite project created + Tailwind configured|Phase 1|✅ Required first|
|Redux store with all 4 slices scaffolded|Phase 1|Even if slices are empty|
|Supabase client initialised and exported|Phase 1|Test with console.log|
|Navbar rendered with correct color tokens|Phase 1|Use Tailwind bg-surface|
|Sidebar rendered with all menu items|Phase 1|Active state = primary green|
|React Router v6 with all routes defined|Phase 1|ProtectedRoute placeholder ok|
|Layout grid (sidebar + main + right panel)|Phase 1|CSS Grid: 240px 1fr 320px|
|.env file created, .gitignore updated|Phase 1|Critical --- do before first commit|

**7. Phase 2 --- Movies Engine (TMDB Integration)**

> \\\*\\\*🎬 Goal: Trending movies displayed, search working, Movie Modal complete\\\*\\\*

**7.1 TMDB API Service**

> // src/services/tmdbApi.js
>
> import axios from \\\\"axios\\\\"
>
> const tmdb = axios.create({
>
> baseURL: import.meta.env.VITE\\\_TMDB\\\_BASE\\\_URL,
>
> params: { api\\\_key: import.meta.env.VITE\\\_TMDB\\\_API\\\_KEY, language: \\\\"en-US\\\\" },
>
> })
>
> export const getTrending = (page=1) =\\\\> tmdb.get(\\\\"/trending/movie/week\\\\", { params:{page} })
>
> export const searchMovies = (query, page=1) =\\\\> tmdb.get(\\\\"/search/movie\\\\", { params:{query,page} })
>
> export const getMovieById = (id) =\\\\> tmdb.get(\\\\`/movie/\\\\${id}\\\\`, { params:{append\\\_to\\\_response:\\\\"credits,videos\\\\"} })
>
> export const getGenres = () =\\\\> tmdb.get(\\\\"/genre/movie/list\\\\")
>
> export const getByGenre = (id, page=1) =\\\\> tmdb.get(\\\\"/discover/movie\\\\", { params:{with\\\_genres:id,page} })
>
> export const imgUrl = (path, size=\\\\"w500\\\\") =\\\\> \\\\`https://image.tmdb.org/t/p/\\\\${size}\\\\${path}\\\\`

**7.2 Movies Redux Slice**

> // src/features/movies/moviesSlice.js (key structure)
>
> const initialState = {
>
> trending: \\\\\\\[\\\\], trendingPage: 1, trendingTotal: 0,
>
> search: \\\\\\\[\\\\], searchQuery: \\\\"\\\\", searchPage: 1,
>
> genres: \\\\\\\[\\\\], activeGenre: null,
>
> currentMovie: null,
>
> status: \\\\"idle\\\\", // idle \\\\| loading \\\\| succeeded \\\\| failed
>
> error: null,
>
> }
>
> // Thunks: fetchTrending, searchMovies, fetchMovieById, fetchGenres

**7.3 Movie Card Component**

* Shows: poster image, movie title, release year, genre tags, TMDB rating badge.
* Hover state: green glow shadow, overlay with "Watch Now" and "Add to Watchlist" buttons.
* Skeleton loader version: animated pulse placeholder while data loads.
* Click opens Movie Modal (dispatches setCurrentMovie action).

**7.4 Movie Modal (Cinematic Detail View)**

The Movie Modal is the most important UI element. It must feel like a cinema poster.

* **Hero Section:** Full-width backdrop image with dark overlay gradient (bottom to top). Title, tagline, and metadata overlaid.
* **Metadata Row:** Release year, runtime, genres (as pills), IMDB score badge, TMDB vote average.
* **Overview:** Plot summary text in body color (#94A3B8).
* **Cast Strip:** Horizontal scroll of actor avatars with name and character.
* **Trailer Button:** Opens YouTube modal if trailer key exists in videos.results.
* **Action Buttons:** "Mark as Watched", "Add to Watchlist", star rating selector.
* **Gemini AI Section:** "🤖 AI Summary" button fetches Gemini-generated review summary.

**7.5 Search Bar with Debounce**

> // src/hooks/useDebounce.js
>
> import { useState, useEffect } from \\\\"react\\\\"
>
> export function useDebounce(value, delay=500) {
>
> const \\\\\\\[debounced, setDebounced\\\\] = useState(value)
>
> useEffect(() =\\\\> {
>
> const t = setTimeout(() =\\\\> setDebounced(value), delay)
>
> return () =\\\\> clearTimeout(t)
>
> }, \\\\\\\[value, delay\\\\])
>
> return debounced
>
> }
>
> \\\_Dispatch searchMovies thunk only when debouncedQuery changes. Show Skeleton Cards during loading state.\\\_

**Phase 2 Checklist**

|**Task / Deliverable**|**Phase**|**Notes**|
|-|-|-|
|Axios TMDB service with all 5 endpoints|Phase 2|Test each in browser console|
|moviesSlice with trending + search state|Phase 2|Use Redux DevTools to verify|
|fetchTrending thunk dispatching correctly|Phase 2|Called in HomePage useEffect|
|MovieCard with hover overlay|Phase 2|Green glow on hover|
|SkeletonCard component (pulse animation)|Phase 2|Show during loading state|
|Debounced SearchBar dispatching thunk|Phase 2|500ms delay minimum|
|Movie Modal with backdrop image|Phase 2|Use /original size for backdrop|
|Genre filter pills connected to Redux|Phase 2|activeGenre in slice|
|Pagination for Trending grid|Phase 2|Infinite scroll or numbered pages|
|Trailer YouTube embed in modal|Phase 2|Check videos.results array|

**8. Phase 3 --- Authentication \& User Profiles**

> \\\*\\\*👤 Goal: Full auth flow + personal watched list + cinematic stats\\\*\\\*

**8.1 Auth Service**

> // src/services/authService.js
>
> import { supabase } from \\\\"./supabaseClient\\\\"
>
> export const signUp = (email, password, username) =\\\\>
>
> supabase.auth.signUp({ email, password, options: { data: { username } } })
>
> export const signIn = (email, password) =\\\\>
>
> supabase.auth.signInWithPassword({ email, password })
>
> export const signOut = () =\\\\> supabase.auth.signOut()
>
> export const getSession = () =\\\\> supabase.auth.getSession()
>
> export const onAuthStateChange = (cb) =\\\\> supabase.auth.onAuthStateChange(cb)

**8.2 Auth Slice**

> const authSlice = createSlice({
>
> name: \\\\"auth\\\\",
>
> initialState: { user: null, session: null, status: \\\\"idle\\\\", error: null },
>
> reducers: { setUser, clearAuth },
>
> extraReducers: // loginThunk, signupThunk, logoutThunk
>
> })
>
> \\\_Call onAuthStateChange in App.jsx to auto-restore session on page refresh. Dispatch setUser from the callback.\\\_

**8.3 Profile Page Sections**

* **Profile Header:** User avatar (Supabase Storage), username, bio, join date, Edit Profile button.
* **Stats Bar:** Total watched movies, total watch hours, favorite genre, average personal rating.
* **Tabs:** "Watched" / "Watchlist" / "Liked" / "Activity" --- each tab fetches from Supabase.
* **Watched Grid:** Movie posters with personal star rating overlay and "watched on" date.
* **Cinematic Stats Chart:** Bar chart of genres watched (use recharts or a simple custom SVG chart).

**8.4 Watched Movies Service**

> // src/services/moviesService.js
>
> export const addWatched = (userId, movieData, rating) =\\\\>
>
> supabase.from(\\\\"watched\\\_movies\\\\").upsert({ user\\\_id: userId, \\\\...movieData, rating })
>
> export const getWatched = (userId) =\\\\>
>
> supabase.from(\\\\"watched\\\_movies\\\\").select(\\\\"\\\\\\\*\\\\").eq(\\\\"user\\\_id\\\\", userId).order(\\\\"watched\\\_at\\\\", {ascending:false})
>
> export const addToWatchlist = (userId, movieData) =\\\\>
>
> supabase.from(\\\\"watchlist\\\\").upsert({ user\\\_id: userId, \\\\...movieData })
>
> export const removeFromWatchlist = (userId, movieId) =\\\\>
>
> supabase.from(\\\\"watchlist\\\\").delete().match({ user\\\_id: userId, movie\\\_id: movieId })

**Phase 3 Checklist**

|**Task / Deliverable**|**Phase**|**Notes**|
|-|-|-|
|Signup form with email + password + username|Phase 3|Validate before submit|
|Login form with error display|Phase 3|Show Supabase error message|
|ProtectedRoute redirects to /auth|Phase 3|Uses useSelector(state.auth.user)|
|Auth state restored on page refresh|Phase 3|onAuthStateChange in App.jsx|
|Profile page layout with 4 tabs|Phase 3|Lazy load tab content|
|Mark movie as watched (from Modal)|Phase 3|Writes to Supabase watched\_movies|
|Personal rating (1--10 stars) saved|Phase 3|StarRating component|
|Watchlist add/remove working|Phase 3|Optimistic UI update in Redux|
|Cinematic stats computed from watched list|Phase 3|Calculate in selector|
|Avatar upload via Supabase Storage|Phase 3|Bucket: avatars, public policy|

**9. Phase 4 --- Social Engine \& Real-time Features**

> \\\*\\\*👥 Goal: Friend requests, live activity feed, push-like notifications\\\*\\\*

**9.1 Friends System**

* **Send Request:** Insert row into friend\_requests (from\_id, to\_id, status="pending").
* **Accept / Decline:** Update status to "accepted" or "declined".
* **Friends List:** Query friend\_requests where (from\_id=me OR to\_id=me) AND status="accepted".
* **Suggestions:** Users not yet connected --- random 5 from profiles table.

**9.2 Activity Feed (Real-time Timeline)**

> // src/services/socialService.js
>
> export const postActivity = (userId, type, payload) =\\\\>
>
> supabase.from(\\\\"activities\\\\").insert({ user\\\_id: userId, type, payload })
>
> // type examples: \\\\"watched\\\\", \\\\"rated\\\\", \\\\"added\\\_watchlist\\\\", \\\\"added\\\_friend\\\\"
>
> export const getFriendsActivities = async (friendIds) =\\\\>
>
> supabase.from(\\\\"activities\\\\").select(\\\\"\\\\\\\*, profiles(username, avatar\\\_url)\\\\")
>
> .in(\\\\"user\\\_id\\\\", friendIds).order(\\\\"created\\\_at\\\\", {ascending:false}).limit(50)

**9.3 Real-time Subscriptions**

> // src/hooks/useRealtime.js
>
> export function useRealtimeFeed(friendIds, onActivity) {
>
> useEffect(() =\\\\> {
>
> const channel = supabase
>
> .channel(\\\\"friends-feed\\\\")
>
> .on(\\\\"postgres\\\_changes\\\\", {
>
> event: \\\\"INSERT\\\\", schema: \\\\"public\\\\", table: \\\\"activities\\\\",
>
> filter: \\\\`user\\\_id=in.(\\\\${friendIds.join(\\\\",\\\\")})\\\\`,
>
> }, (payload) =\\\\> onActivity(payload.new))
>
> .subscribe()
>
> return () =\\\\> supabase.removeChannel(channel)
>
> }, \\\\\\\[friendIds\\\\])
>
> }

**9.4 Notification System**

* **Trigger:** When user receives friend request or someone comments/reacts to their activity.
* **Storage:** notifications table (user\_id, type, from\_user, payload, is\_read, created\_at).
* **Badge:** Real-time subscription on notifications table filters unread count.
* **Bell Icon:** Shows red badge with count. Click opens notification dropdown.
* **Mark Read:** Clicking a notification marks it read and navigates to relevant content.

**Phase 4 Checklist**

|**Task / Deliverable**|**Phase**|**Notes**|
|-|-|-|
|Friend request send/accept/decline UI|Phase 4|Update Redux state optimistically|
|Friends list page with status indicators|Phase 4|Online dot via Supabase presence|
|Activity posted when movie marked watched|Phase 4|Auto-call postActivity|
|Friends' activity feed on HomePage|Phase 4|Right panel or dedicated tab|
|Real-time subscription on activities table|Phase 4|useRealtimeFeed hook|
|Notification bell with unread count badge|Phase 4|Real-time subscription|
|Notification dropdown with mark-read|Phase 4|Auto-mark on click|
|Supabase RLS policies on all social tables|Phase 4|Critical for security|
|Social slice with friends + notifications|Phase 4|Separate selectors for each|

**10. Phase 5 --- UI Polish \& Cinematic Experience**

> \\\*\\\*✨ Goal: The app should FEEL like a premium streaming service\\\*\\\*

**10.1 Hero Banner (Featured Film)**

* Full-width backdrop with parallax-like dark overlay (CSS background-attachment or JS scroll).
* Animated text entrance (Tailwind animate-fadeInUp or Framer Motion).
* Carousel: auto-play every 6 seconds through top 5 trending films.
* Progress dots below banner indicate current film position.

**10.2 Skeleton Loading System**

* SkeletonCard: exact same dimensions as MovieCard --- grey pulse for poster, two lines for title.
* SkeletonModal: full modal placeholder shown for 300ms before content loads.
* SkeletonProfile: avatar circle + 3 stat bars pulsing.

> \\\_Use Tailwind animate-pulse with bg-surface color for all skeletons. This creates a premium loading feel.\\\_

**10.3 Gemini AI Integration**

> // src/services/geminiService.js
>
> export async function getMovieSummary(title, overview, genres) {
>
> const prompt = \\\\`You are a film critic. In 3 sentences, give an evocative
>
> summary of \\\\"\\\\${title}\\\\". Genres: \\\\${genres}. Plot: \\\\${overview}
>
> Make it cinematic and compelling.\\\\`
>
> const res = await fetch(
>
> \\\\`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=\\\\${KEY}\\\\`,
>
> { method:\\\\"POST\\\\", headers:{\\\\"Content-Type\\\\":\\\\"application/json\\\\"},
>
> body: JSON.stringify({ contents: \\\\\\\[{ parts: \\\\\\\[{ text: prompt }\\\\] }\\\\] }) }
>
> )
>
> const data = await res.json()
>
> return data.candidates\\\\\\\[0\\\\].content.parts\\\\\\\[0\\\\].text
>
> }

**10.4 Micro-interactions \& Animations**

* **Card Hover:** transform scale(1.04) + green-glow shadow --- 200ms transition.
* **Modal Open:** Fade in + slide up from bottom --- 300ms ease-out.
* **Button Press:** Scale down to 0.97 on active state.
* **Notification Arrive:** Bell icon shake animation (CSS keyframes) for 1 second.
* **Star Rating:** Stars fill left-to-right on hover with color transition from inactive to #FACC15.
* **Watchlist Toggle:** Heart icon fill animation --- empty → filled with scale bounce.

**Phase 5 Checklist**

|**Task / Deliverable**|**Phase**|**Notes**|
|-|-|-|
|Hero banner with auto-play carousel|Phase 5|5 trending films, 6s interval|
|Skeleton loaders for all async components|Phase 5|Must match exact layout|
|Card hover animation (scale + glow)|Phase 5|Tailwind transition classes|
|Movie Modal open/close animation|Phase 5|CSS transform or Framer|
|Gemini AI summary button in Modal|Phase 5|Show spinner while fetching|
|Star rating hover animation|Phase 5|Fills stars progressively|
|Notification bell shake on new item|Phase 5|CSS @keyframes shake|
|Responsive design (tablet + mobile)|Phase 5|Sidebar collapse on mobile|
|Dark mode is default --- verify contrast|Phase 5|WCAG AA minimum|

**11. Redux Store Architecture**

**State Shape Overview**

|**Slice**|**Key State Fields**|**Key Actions / Thunks**|
|-|-|-|
|auth|user, session, status, error|loginThunk, signupThunk, logoutThunk, setUser|
|movies|trending\[], search\[], genres\[], currentMovie, status|fetchTrending, searchMovies, fetchMovieById, setActiveGenre|
|profile|watched\[], watchlist\[], liked\[], stats{}|fetchWatched, addWatched, addToWatchlist, removeWatchlist|
|social|friends\[], requests\[], activities\[], notifications\[]|fetchFriends, sendRequest, acceptRequest, fetchNotifications|

**Selector Pattern**

> // Always use selectors --- never access state.movies.trending directly in components
>
> export const selectTrending = (state) =\\\\> state.movies.trending
>
> export const selectMovieStatus = (state) =\\\\> state.movies.status
>
> export const selectCurrentUser = (state) =\\\\> state.auth.user
>
> export const selectUnreadCount = (state) =\\\\>
>
> state.social.notifications.filter(n =\\\\> !n.is\\\_read).length

**12. Supabase Database Schema**

**Table: profiles**

|**Column**|**Type**|**Notes**|
|-|-|-|
|id|uuid (PK)|References auth.users.id --- set via trigger|
|username|text (unique)|Chosen during signup|
|bio|text|Optional user biography|
|avatar\_url|text|Path in Supabase Storage: avatars bucket|
|created\_at|timestamptz|Default: now()|

**Table: watched\_movies**

|**Column**|**Type**|**Notes**|
|-|-|-|
|id|bigint (PK)|Auto-increment|
|user\_id|uuid (FK)|References profiles.id|
|movie\_id|integer|TMDB movie ID|
|title|text|Cached from TMDB|
|poster\_path|text|Cached TMDB poster path|
|genres|text\[]|Array of genre names|
|runtime|integer|Minutes --- for stats calculation|
|rating|numeric(3,1)|Personal rating 0.0--10.0|
|watched\_at|timestamptz|Default: now()|

**Table: watchlist**

|**Column**|**Type**|**Notes**|
|-|-|-|
|id|bigint (PK)|Auto-increment|
|user\_id|uuid (FK)|References profiles.id|
|movie\_id|integer|TMDB movie ID|
|title|text|Cached title|
|poster\_path|text|Cached poster|
|added\_at|timestamptz|Default: now()|

**Table: friend\_requests**

|**Column**|**Type**|**Notes**|
|-|-|-|
|id|bigint (PK)|Auto-increment|
|from\_id|uuid (FK)|Sender --- references profiles.id|
|to\_id|uuid (FK)|Receiver --- references profiles.id|
|status|text|"pending" \| "accepted" \| "declined"|
|created\_at|timestamptz|Default: now()|

**Table: activities**

|**Column**|**Type**|**Notes**|
|-|-|-|
|id|bigint (PK)|Auto-increment|
|user\_id|uuid (FK)|Actor --- references profiles.id|
|type|text|"watched" \| "rated" \| "added\_watchlist" \| "added\_friend"|
|payload|jsonb|Movie data or friend info --- flexible schema|
|created\_at|timestamptz|Default: now()|

**Table: notifications**

|**Column**|**Type**|**Notes**|
|-|-|-|
|id|bigint (PK)|Auto-increment|
|user\_id|uuid (FK)|Recipient|
|from\_user\_id|uuid (FK)|Sender (nullable)|
|type|text|"friend\_request" \| "friend\_accepted" \| "activity\_reaction"|
|payload|jsonb|Additional context data|
|is\_read|boolean|Default: false|
|created\_at|timestamptz|Default: now()|

**Row Level Security (RLS) --- Critical Rules**

* **profiles:** SELECT → public. UPDATE → auth.uid() = id only.
* **watched\_movies:** ALL operations → auth.uid() = user\_id only.
* **watchlist:** ALL operations → auth.uid() = user\_id only.
* **friend\_requests:** SELECT → auth.uid() = from\_id OR auth.uid() = to\_id. INSERT → auth.uid() = from\_id. UPDATE → auth.uid() = to\_id (only receiver can accept/decline).
* **activities:** SELECT → friends only (via friend\_requests join). INSERT → auth.uid() = user\_id.
* **notifications:** SELECT + UPDATE → auth.uid() = user\_id only.

**13. API Service Layer**

**Axios Interceptors**

> // Global error handler in tmdbApi.js
>
> tmdb.interceptors.response.use(
>
> (res) =\\\\> res,
>
> (err) =\\\\> {
>
> console.error(\\\\"TMDB Error:\\\\", err.response?.status, err.response?.data)
>
> return Promise.reject(err)
>
> }
>
> )

**TMDB Endpoints Reference**

|**Endpoint**|**Method**|**Usage**|
|-|-|-|
|/trending/movie/week|GET|Homepage trending grid|
|/search/movie?query=X|GET|Search bar results|
|/movie/{id}|GET|Movie detail modal|
|/movie/{id}?append\_to\_response=credits,videos|GET|Modal with cast + trailer|
|/genre/movie/list|GET|Genre filter pills|
|/discover/movie?with\_genres={id}|GET|Filter by genre|
|/movie/now\_playing|GET|New releases section|
|/movie/top\_rated|GET|Top rated section|

**14. Component Library (Atomic Design)**

**Atoms**

|**Component**|**Props**|**Description**|
|-|-|-|
|Button|variant, size, onClick, disabled, loading|primary\|secondary\|ghost variants, spinner on loading|
|Input|type, placeholder, value, onChange, icon, error|Dark themed, icon slot, error state border red|
|Avatar|src, size, fallback, online|Circular image, green dot for online, initials fallback|
|Badge|text, color, size|Inline pill for genres, ratings, status|
|StarRating|value, max, onChange, readonly|Interactive stars with hover fill animation|
|SkeletonCard|width, height|Pulse placeholder matching MovieCard dimensions|
|Spinner|size, color|CSS border-radius spinner for loading states|

**Molecules**

|**Component**|**Key State**|**Description**|
|-|-|-|
|Navbar|auth.user, social.unreadCount|Top bar: logo, nav, search icon, bell, avatar|
|Sidebar|router location|Left nav: menu + library + general sections|
|Modal|isOpen, onClose, children|Dark overlay, centered card, close on backdrop click|
|GenreFilter|genres\[], activeGenre|Scrollable pill row, active pill = green background|
|ActivityCard|activity object|Friend avatar + action text + movie poster thumbnail|
|FriendCard|profile, status|Avatar, username, "Add Friend" or "Pending" button|
|NotificationItem|notification|Icon + text + time ago + mark read on click|

**15. Routing Map**

|**Route**|**Component**|**Protected?**|**Description**|
|-|-|-|-|
|/|HomePage|No|Hero banner + Trending + Binge Watched + Continue Watching|
|/discover|DiscoverPage|No|Full search + filters + infinite scroll results|
|/movie/:id|MovieDetailPage|No|Full movie detail (fallback if modal not used)|
|/auth|AuthPage|No (redirect if logged in)|Login / Signup tabs|
|/profile/:userId|ProfilePage|Yes|User profile with tabs|
|/friends|FriendsPage|Yes|Friends list + requests + suggestions|
|/watchlist|WatchlistPage|Yes|User's full watchlist grid|
|/history|HistoryPage|Yes|Watched history with ratings + dates|

**16. Environment Variables Reference**

|**Variable**|**Required**|**Where to Get It**|
|-|-|-|
|VITE\_TMDB\_API\_KEY|Yes|themoviedb.org → Settings → API|
|VITE\_TMDB\_BASE\_URL|Yes|Hardcode: https://api.themoviedb.org/3|
|VITE\_TMDB\_IMG\_URL|Yes|Hardcode: https://image.tmdb.org/t/p/w500|
|VITE\_SUPABASE\_URL|Yes|Supabase Dashboard → Settings → API|
|VITE\_SUPABASE\_ANON\_KEY|Yes|Supabase Dashboard → Settings → API|
|VITE\_GEMINI\_API\_KEY|Yes|aistudio.google.com → Get API Key|

**17. Deployment Checklist**

**Pre-deployment**

* All .env variables are set in Vercel / Netlify environment settings.
* Supabase RLS is enabled on ALL tables --- verify in Table Editor.
* Supabase Storage bucket "avatars" has public read policy.
* TMDB API key rate limits reviewed (40 requests/10s on free tier).
* run: npm run build --- ensure zero build errors.
* Test auth flow: signup → login → profile → logout on production URL.

**Vercel Deployment Steps**

1. Push repo to GitHub.
2. Go to vercel.com → New Project → Import from GitHub.
3. Set Framework Preset to "Vite".
4. Add all VITE\_ environment variables in Vercel project settings.
5. Click Deploy. Vercel auto-detects vite build + dist output.
6. After deploy, add production URL to Supabase → Auth → URL Configuration (Redirect URLs).

**18. Testing Strategy**

**Manual Test Scenarios (Critical Path)**

|**Scenario**|**Expected Result**|**Priority**|
|-|-|-|
|Search for "Inception"|Results appear within 500ms of stop typing|P0|
|Open Movie Modal|Backdrop loads, cast shown, no layout shift|P0|
|Sign up new user|Profile created in Supabase, redirected to home|P0|
|Mark movie as watched|Appears in profile Watched tab instantly|P0|
|Send friend request|Recipient sees notification badge|P1|
|Accept friend request|Activity feed updates in real-time|P1|
|Add to watchlist|Heart icon fills, movie appears in Watchlist page|P1|
|Gemini AI summary|Summary appears within 3s, no API key exposed|P1|
|Refresh page while logged in|Session restored, stays on same page|P0|
|Mobile viewport (<768px)|Sidebar collapses, layout is usable|P2|

**Common Bugs to Watch For**

* **CORS on TMDB:** Always call via Axios service, never direct fetch from components.
* **Supabase RLS 403:** Check if user is authenticated before any DB call. Log supabase.auth.getUser() to debug.
* **Redux stale state:** Ensure watchlist and watched arrays are updated optimistically in reducers.
* **Real-time not firing:** Verify Supabase project has Realtime enabled in Database settings.
* **TMDB image 404:** Some movies have null poster\_path --- always guard with conditional: poster\_path ? imgUrl(poster\_path) : "/placeholder.jpg".
* **Gemini API key exposed:** All Gemini calls must be server-side (Supabase Edge Function) in production.

*🎬 MyMovies SOP --- End of Document • Built with ❤️ for Cinema Lovers*

