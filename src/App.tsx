import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import { useEffect } from 'react';
import { theme } from './theme';

import NotFound from './pages/NotFound';

/**
 * ProtectedRoute: Redirects to /login if there is no active session stored.
 * This is a client-side guard — the actual auth check is in Dashboard's useEffect too.
 */
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const session = localStorage.getItem('realestate_session');
  return session ? <>{children}</> : <Navigate to="/login" replace />;
};

const App: React.FC = () => {
  // Inject theme.ts values as global CSS Custom Properties (CSS variables)
  // so they automatically update Tailwind configurations and components.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-brand-50', theme.colors.brand50);
    root.style.setProperty('--color-brand-100', theme.colors.brand100);
    root.style.setProperty('--color-brand-200', theme.colors.brand200);
    root.style.setProperty('--color-brand-300', theme.colors.brand300);
    root.style.setProperty('--color-brand-400', theme.colors.brand400);
    root.style.setProperty('--color-brand-500', theme.colors.brand500);
    root.style.setProperty('--color-brand-600', theme.colors.brand600);
    root.style.setProperty('--color-brand-700', theme.colors.brand700);
    root.style.setProperty('--color-brand-800', theme.colors.brand800);
    root.style.setProperty('--color-brand-900', theme.colors.brand900);
    root.style.setProperty('--color-brand-950', theme.colors.brand950);

    root.style.setProperty('--color-accent-gold', theme.colors.accentGold);
    root.style.setProperty('--color-accent-gold-dark', theme.colors.accentGoldDark);

    root.style.setProperty('--color-backdrop', theme.colors.backdrop);

    root.style.setProperty('--color-bg-main', theme.colors.bgMain);
    root.style.setProperty('--color-bg-card', theme.colors.bgCard);

    root.style.setProperty('--color-border-default', theme.colors.borderDefault);
    root.style.setProperty('--color-border-light', theme.colors.borderLight);

    root.style.setProperty('--color-text-main', theme.colors.textMain);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--color-text-muted', theme.colors.textMuted);

    root.style.setProperty('--color-danger', theme.colors.danger);
    root.style.setProperty('--color-danger-hover', theme.colors.dangerHover);

    root.style.setProperty('--color-rent-bg', theme.colors.rentBg);
    root.style.setProperty('--color-rent-border', theme.colors.rentBorder);
    root.style.setProperty('--color-rent-text', theme.colors.rentText);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to /login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback for unmatched routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
