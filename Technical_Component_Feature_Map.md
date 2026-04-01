# 🎬 filmO: Technical Component & Feature Map

_A definitive architectural "Source of Truth" for mapping the relationships between Atomic UI elements and Feature components based on the MyMovies SOP._

---

## 🏗️ Directory Tree Overview

```text
src/
├── features/
│   ├── auth/           (Authentication Flow)
│   ├── movies/         (TMDB Integration & Discovery)
│   ├── profile/        (User Stats & History)
│   └── social/         (Friends & Live Feed)
├── ui/
│   ├── atoms/          (Dumb primitives: Buttons, Inputs)
│   ├── molecules/      (Composite UI: Navbar, Modals)
│   └── layouts/        (Page Wrappers: MainLayout, DiscoverLayout)
├── services/           (API & DB Clients)
└── store/              (Redux Configuration)
```

---

## A. Feature-to-Component Matrix

This matrix details how each standard feature connects its "Smart Components" to the shared UI atomic system, state execution, and backend services.

| Feature Area | Smart Components                                                                                     | Consumed UI Atoms/Molecules                                                     | Associated Redux Slice | Connected Services                         |
| :----------- | :--------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------ | :--------------------- | :----------------------------------------- |
| **Auth**     | `AuthForm.jsx`                                                                                       | _(Currently using native inputs/buttons)_                                       | `authSlice.js`         | `authService.js`                           |
| **Movies**   | `TrendingGrid.jsx`<br/>`HeroBanner.jsx`<br/>`MovieModal.jsx`<br/>`MovieCard.jsx`<br/>`SearchBar.jsx` | `SkeletonCard`<br/>`ErrorState`<br/>`Modal`<br/>`GridMotion`<br/>`RotatingText` | `moviesSlice.js`       | `tmdbApi.js`<br/>`geminiService.js`        |
| **Profile**  | `ProfilePage.jsx`<br/>`WatchedList.jsx`<br/>`CinematicStats.jsx`                                     | _(Future: `Avatar`, `ProgressBar`)_                                             | `profileSlice.js`      | `moviesService.js`<br/>`supabaseClient.js` |
| **Social**   | `ActivityFeed.jsx`<br/>`FriendsList.jsx`<br/>`NotificationBell.jsx`                                  | _(Future: `Avatar`, `Badge`, `Search`)_                                         | `socialSlice.js`       | `socialService.js`                         |

---

## B. The 'Atomic' Connection Registry

A breakdown of the `/src/ui/` folder mapping every primitive to its Prop Contract.

### ⚛️ Atoms (Primitives)

| Atom Name      | Prop Contract                            | Status/Notes                               |
| :------------- | :--------------------------------------- | :----------------------------------------- |
| `NavLink`      | `({ href, children, active })`           | Active in `Sidebar`                        |
| `MenuButton`   | `({ isOpen, onClick })`                  | Active in `Navbar`                         |
| `Skeleton`     | `({ className, variant = 'box' })`       | Available for loading states               |
| `SkeletonCard` | `()`                                     | Active in `TrendingGrid`, `DiscoverLayout` |
| `GridMotion`   | `({ items, gradientColor })`             | Used in Hero                               |
| `pagination`   | _(Standard `{ page, onChange }`)_        | active in Search/Discover                  |
| `RotatingText` | _(Standard `{ texts }`)_                 | Used in Hero                               |
| `Search`       | _(Standard `{ onChange, placeholder }`)_ | Used in Discover                           |

### 🧬 Molecules (Composites)

| Molecule Name            | Prop Contract                               | Status/Notes                                          |
| :----------------------- | :------------------------------------------ | :---------------------------------------------------- |
| `Modal`                  | `({ isOpen, onClose, children, maxWidth })` | Powering `MovieModal`                                 |
| `ErrorState`             | `({ message, onRetry, title })`             | Active in `TrendingGrid`                              |
| `Sidebar` / `RightPanel` | `()`                                        | Layout components                                     |
| `Navbar`                 | `()`                                        | Global navigation                                     |
| `GenreFilter`            | `()`                                        | Active on `HomePage`                                  |
| `AboutSection`           | `()`                                        | Active on `HomePage`                                  |
| `heroSection`            | `()`                                        | Active on `HomePage`. **Note:** Casing inconsistency. |

### 👻 The "Orphan" Components

The following Atoms/Molecules are defined in the directory but currently **are not imported or consumed** anywhere in the `src` features. They are "orphans" awaiting integration:

- ❌ `Avatar.jsx`
- ❌ `Badge.jsx`
- ❌ `Button.jsx`
- ❌ `Input.jsx`
- ❌ `ProgressBar.jsx`
- ❌ `StarRating.jsx`

_(Recommendation: Start importing these orphans into your Profile and Social features instead of relying on native HTML elements.)_

---

## C. Feature Workflow Cheat-Sheet

When building or debugging a specific user flow, target these exact 3-4 files to avoid getting lost in the "loosey-goosey" tree.

### Task 1: Marking a Movie as Watched (from a Modal)

1. **The UI Entry:** `src/features/movies/MovieModal.jsx` (Where the user clicks the action)
2. **The Logic (Redux):** `src/features/profile/profileSlice.js` (Dispatches the watched action to global state)
3. **The Target UI:** `src/features/profile/WatchedList.jsx` (List updates to show the new movie)
4. **The Backend Sync:** `src/services/moviesService.js` (Pushes the insert to Supabase)

### Task 2: Editing User Profile (e.g., Changing Avatar/Bio)

1. **The UI Entry:** `src/features/profile/ProfilePage.jsx` (Form rendering)
2. **The Logic (Redux):** `src/features/profile/profileSlice.js` (Managing fetching/updating profile state)
3. **The Backend Sync:** `src/services/supabaseClient.js` (Storage updates to `avatars` bucket)

### Task 3: Movie Search Auto-Complete Flow

1. **The UI Entry:** `src/features/movies/SearchBar.jsx` (Input field & Debounce Hook)
2. **The Logic (Redux):** `src/features/movies/moviesSlice.js` (`searchMovies` async thunk)
3. **The Backend Sync:** `src/services/tmdbApi.js` (TMDB GET `search/movie`)
4. **The Loading State:** `src/ui/atoms/SkeletonCard.jsx` (Visual feedback while fetching)

---

## D. Structural Cleanup Recommendations

As your Lead Frontend Architect, here is my diagnosis of "leaky abstractions" and coupling issues you need to fix:

1. **Leaky Molecules vs. Layouts:**
   `Sidebar.jsx`, `RightPanel.jsx`, and `AboutSection.jsx` currently live in `ui/molecules`. Because these components dictate major page structures rather than highly reusable UI combinations, they should ideally be moved to `ui/layouts` or kept within an explicit `features/home` folder.
2. **Casing Inconsistencies:**
   `pagination.jsx` and `heroSection.jsx` are incorrectly using camelCase instead of PascalCase. Rename them to `Pagination.jsx` and `HeroSection.jsx` to adhere to standard React conventions.
3. **Integrate the Orphans:**
   Currently, the `Auth`, `Social`, and `Profile` features seem to bypass the Atomic design system (as `Avatar`, `Input`, `Button`, etc., are un-imported). Refactor your `AuthForm` to consume `Input.jsx` and `Button.jsx` to ensure global styling consistency rules apply universally.

4. **Isolate Feature Cross-Contamination:**
   Ensure `features/movies` does not directly import things from `features/profile`. Always route cross-feature communication through the central Redux store (`app/store.js`).
