import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useBooking';

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/HomePage';
import RoomListPage from './pages/RoomListPage';
import RoomDetailPage from './pages/RoomDetailPage';
import BookingPage from './pages/BookingPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminRoomPage from './pages/AdminRoomPage';

// Protected Route Component
import ContactPage from './pages/ContactPage';
import SettingsPage from './pages/SettingsPage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import HistoryPage from './pages/HistoryPage';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Main App Layout
const MainLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-1">
      {children}
    </main>
    <Footer />
  </div>
);

// App Content
const AppContent = () => {
  const { initializeUser } = useAuth();

  useEffect(() => {
    initializeUser();
  }, [initializeUser]);

  return (
    <Routes>
      {/* Auth Routes (No Layout) */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Main Routes (With Layout) */}
      <Route
        path="/"
        element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <MainLayout>
            <ContactPage />
          </MainLayout>
        }
      />
      <Route
        path="/services"
        element={
          <MainLayout>
            <ServicesPage />
          </MainLayout>
        }
      />
      <Route
        path="/blog"
        element={
          <MainLayout>
            <BlogPage />
          </MainLayout>
        }
      />
      <Route
        path="/settings"
        element={
          <MainLayout>
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          </MainLayout>
        }
      />
      <Route
        path="/rooms"
        element={
          <MainLayout>
            <RoomListPage />
          </MainLayout>
        }
      />
      <Route
        path="/rooms/:roomId"
        element={
          <MainLayout>
            <RoomDetailPage />
          </MainLayout>
        }
      />
      <Route
        path="/booking"
        element={
          <MainLayout>
            <BookingPage />
          </MainLayout>
        }
      />
      <Route
        path="/booking-confirmation/:bookingId"
        element={
          <MainLayout>
            <BookingConfirmationPage />
          </MainLayout>
        }
      />
      <Route
        path="/dashboard"
        element={
          <MainLayout>
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          </MainLayout>
        }
      />
      <Route
        path="/history"
        element={
          <MainLayout>
            <ProtectedRoute>
              <HistoryPage />
            </ProtectedRoute>
          </MainLayout>
        }
      />
      <Route
        path="/admin/rooms"
        element={
          <MainLayout>
            <ProtectedRoute>
              <AdminRoomPage />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      {/* Catch all - Redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

// Main App Component
const App = () => {
  return (
    <Router>
      <AuthProvider>
        <BookingProvider>
          <AppContent />
        </BookingProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
