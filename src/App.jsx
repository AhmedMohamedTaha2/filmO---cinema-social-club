import React, { Suspense, useEffect, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { useNotifications } from "./hooks/useNotifications";
import NavbarComponent from "./layout/Navbar";
import SearchComponent from "./Features/search/Search";
import ContainerComponent from "./layout/layoutContainer";
import MovieDetailModal from "./Features/movies/MovieDetailModal";
import FooterComponent from "./layout/Footer";
import LoadingPage from "./pages/LoadingPage";
import ErrorPage from "./pages/ErrorPage";
import { fetchMovieDetailThunk } from "./app/appSlice";
import ProtectedRoute from "./Components/ProtectedRoute";
import ErrorBoundary from "./Components/ErrorBoundary";
import { checkAuthSession } from "./Features/Auth/AuthSlice";

// Lazy load routes
const HomepageComponent = lazy(() => import("./Features/home/Homepage"));
const MovieList = lazy(() => import("./Features/movies/MovieList"));
const AboutComponent = lazy(() => import("./Features/home/About"));
const AuthPage = lazy(() => import("./Features/Auth/AuthPage"));
const AuthRedirect = lazy(() => import("./Features/Auth/AuthRedirect"));
const ProfileDashboard = lazy(() => import("./pages/Profile/ProfileDashboard"));
const SettingsPage = lazy(() => import("./pages/Profile/SettingsPage"));
const PublicProfile = lazy(() => import("./pages/Profile/PublicProfile"));
const TimelinePage = lazy(() => import("./pages/Timeline/TimelinePage"));

function App() {
  const dispatch = useDispatch();
  const selectedMovieId = useSelector((state) => state.app.selectedMovieId);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { isCheckingAuth } = useSelector((state) => state.auth);

  useNotifications();

  useEffect(() => {
    dispatch(checkAuthSession());
  }, [dispatch]);

  useEffect(() => {
    if (selectedMovieId) {
      dispatch(fetchMovieDetailThunk(selectedMovieId));
    }
  }, [selectedMovieId, dispatch]);

  if (isCheckingAuth) return <LoadingPage />;

  return (
    <ErrorBoundary>
    <Router>
      <div className="w-full min-h-screen bg-slate-950 p-0 flex flex-col overflow-x-hidden">
        <NavbarComponent>
          <SearchComponent />
        </NavbarComponent>

        <main className="flex-1 w-full flex flex-col items-center">
          <Suspense fallback={<LoadingPage />}>
            <Routes>
              <Route path="/" element={<HomepageComponent />} />
              <Route path="/search" element={
                 <ContainerComponent>
                   <MovieList />
                 </ContainerComponent>
              } />
              <Route path="/about" element={<AboutComponent />} />
              {/* Protected Routes */}
              <Route path="/timeline" element={<ProtectedRoute><TimelinePage /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfileDashboard /></ProtectedRoute>} />
              <Route path="/profile/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
              <Route path="/profile/:userId" element={<ProtectedRoute><PublicProfile /></ProtectedRoute>} />
              
              {/* Auth */}
              <Route path="/login" element={isAuthenticated ? <Navigate to="/timeline" replace /> : <AuthPage mode="login" />} />
              <Route path="/signup" element={isAuthenticated ? <Navigate to="/timeline" replace /> : <AuthPage mode="signup" />} />
              <Route path="/auth-redirect" element={<AuthRedirect />} />
              <Route path="/loading" element={<LoadingPage />} />
              <Route path="/error" element={<ErrorPage />} />
              <Route path="*" element={<AuthPage mode="login" routeError={{ statusText: "Page not found" }} />} />
            </Routes>
          </Suspense>
        </main>
        <MovieDetailModal />
        <FooterComponent />
      </div>
    </Router>
    </ErrorBoundary>
  );
}

export default App;
