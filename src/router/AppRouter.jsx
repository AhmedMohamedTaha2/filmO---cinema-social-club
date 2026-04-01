import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
const MainLayout = lazy(() => import("../ui/layouts/MainLayout"));
import ProtectedRoute from "./ProtectedRoute";
import { Loader2 } from "lucide-react";
const FeedPage = lazy(() => import("../pages/FeedPage"));

// Dynamic Imports
const HomePage = lazy(() => import("../pages/HomePage"));
const DiscoverPage = lazy(() => import("../pages/DiscoverPage"));
const ProfilePage = lazy(() => import("../pages/ProfilePage"));
const FriendsPage = lazy(() => import("../pages/FriendsPage"));
const MovieDetailPage = lazy(() => import("../pages/MovieDetailPage"));
const AuthPage = lazy(() => import("../pages/AuthPage"));
const WatchlistPage = lazy(() => import("../pages/WatchlistPage"));
const HistoryPage = lazy(() => import("../pages/HistoryPage"));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <Loader2 className="animate-spin text-primary size-10" />
  </div>
);

// eslint-disable-next-line react-refresh/only-export-components
export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageLoader />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: "discover",
        element: (
          <Suspense fallback={<PageLoader />}>
            <DiscoverPage />
          </Suspense>
        ),
      },
      {
        path: "movie/:id",
        element: (
          <Suspense fallback={<PageLoader />}>
            <MovieDetailPage />
          </Suspense>
        ),
      },
      {
        path: "profile/:userId",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <ProfilePage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "friends",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <FriendsPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "feed",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <FeedPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "watchlist",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <WatchlistPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "history",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <HistoryPage />
            </Suspense>
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: (
      <Suspense fallback={<PageLoader />}>
        <AuthPage />
      </Suspense>
    ),
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
