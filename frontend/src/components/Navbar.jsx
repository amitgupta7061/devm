import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  LogOut, 
  Activity, 
  ShieldCheck, 
  Wrench, 
  GraduationCap,
  Terminal,
  Cpu,
  Menu,
  X
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const getRoleBadge = () => {
    switch (user?.role) {
      case 'admin':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            Administrator
          </span>
        );
      case 'staff':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <Wrench className="w-3.5 h-3.5" />
            Maintenance Staff
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
            <GraduationCap className="w-3.5 h-3.5" />
            Student
          </span>
        );
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <header className="bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo & Title */}
            <div 
              role="button"
              tabIndex={0}
              aria-label="SmartCampus Home Dashboard"
              onClick={() => handleNavClick('dashboard')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNavClick('dashboard');
                }
              }}
              className="flex items-center gap-3 cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg p-1 transition"
            >
              <div className="w-9 h-9 rounded-lg bg-violet-600 flex items-center justify-center shadow-sm shadow-violet-600/20">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg tracking-tight text-slate-900">
                    SMART<span className="text-violet-600">CAMPUS</span>
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  Service Management Portal
                </p>
              </div>
            </div>

            {/* Desktop Navigation Controls & User Info */}
            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'dashboard'
                    ? 'bg-violet-50 text-violet-700 border border-violet-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dashboard
              </button>

              <a
                href={`http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:8085`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition"
              >
                Nagios (:8085)
              </a>

              <a
                href={`http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:8080`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200 transition"
              >
                Jenkins (:8080)
              </a>

              <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
                <div className="text-right">
                  <div className="text-sm font-semibold text-slate-900 leading-tight">
                    {user?.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {getRoleBadge()}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                title="Sign Out"
                aria-label="Sign Out of account"
                className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4 shadow-lg">
            {/* User Profile Info in Mobile */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <div className="text-sm font-bold text-slate-900">{user?.name}</div>
                <div className="text-xs text-slate-500">{user?.email}</div>
              </div>
              <div>{getRoleBadge()}</div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold bg-violet-600 text-white"
              >
                Application Dashboard
              </button>
              <a
                href={`http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:8085`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200"
              >
                Nagios Core (:8085)
              </a>
              <a
                href={`http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:8080`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-200"
              >
                Jenkins CI/CD (:8080)
              </a>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
