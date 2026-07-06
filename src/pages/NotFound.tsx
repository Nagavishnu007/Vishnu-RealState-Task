import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Logo from '../components/ui/Logo';

const NotFound: React.FC = () => {
  const navigate = useNavigate();
  const session = localStorage.getItem('realestate_session');

  const handleReturn = () => {
    if (session) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-4 relative overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="w-full max-w-lg text-center animate-slide-up space-y-8 z-10">
        {/* Logo / Branding */}
        <Logo />

        {/* 404 Glass Card */}
        <div className="glass-panel p-8 sm:p-12 space-y-6">
          <div className="relative">
            <span className="text-8xl sm:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-emerald-500 opacity-20 block select-none">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Page Not Found
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-sm mx-auto">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => navigate(-1)}
              className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
            <button
              onClick={handleReturn}
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" />
              {session ? 'Back to Dashboard' : 'Back to Login'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
