import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import logo from '../../assets/logo.svg';

const studentNavItems = [
  { to: '/app/dashboard', label: 'Dashboard' },
  { to: '/app/subjects', label: 'Subjects' },
  { to: '/app/lessons', label: 'Lessons' },
  { to: '/app/games', label: 'Games' },
  { to: '/app/achievements', label: 'Achievements' },
  { to: '/app/social', label: 'Social Skills' },
  { to: '/app/progress', label: 'Progress' },
  { to: '/app/feedback', label: 'Feedback' }
];

const parentTeacherNavItems = [
  { to: '/app/admin', label: 'Dashboard' },
  { to: '/app/progress', label: 'Progress' },
  { to: '/app/achievements', label: 'Achievements' },
  { to: '/app/feedback', label: 'Feedback' }
];

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isParentOrTeacher = user?.role === 'parent' || user?.role === 'teacher';
  const navItems = isParentOrTeacher ? parentTeacherNavItems : studentNavItems;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <button
          onClick={() => navigate('/app/dashboard')}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="FosterQuest"
            className="h-10 w-10 rounded-3xl border border-white/10 shadow-soft"
          />
          <div className="text-left">
            <div className="font-display text-lg font-semibold text-slate-50">
              FosterQuest
            </div>
            <div className="text-[11px] text-slate-300">
              Empowering Young Minds
            </div>
          </div>
        </button>

        <nav className="hidden items-center gap-3 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'rounded-full px-3 py-1.5 text-xs font-semibold transition',
                  isActive
                    ? 'bg-foster-teal/20 text-foster-teal'
                    : 'text-slate-300 hover:bg-slate-800/80'
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
          {isParentOrTeacher && (
            <NavLink
              to="/app/admin"
              className={({ isActive }) =>
                [
                  'rounded-full px-3 py-1.5 text-xs font-semibold transition',
                  isActive
                    ? 'bg-foster-pink/20 text-foster-pink'
                    : 'text-foster-pink hover:bg-slate-800/80'
                ].join(' ')
              }
            >
              Admin
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden text-right text-xs md:block">
            <div className="font-semibold text-slate-100">
              {user?.name || 'Explorer'}
            </div>
            <div className="text-slate-400 capitalize">{user?.role || 'guest'}</div>
          </div>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-foster-purple via-foster-teal to-foster-pink text-xs font-bold text-slate-950"
            aria-label="Profile menu"
            onClick={logout}
          >
            {user?.name?.charAt(0).toUpperCase() || 'F'}
          </button>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t border-slate-800/80 px-2 py-2 text-xs lg:hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'whitespace-nowrap rounded-full px-3 py-1 font-semibold',
                isActive
                  ? 'bg-foster-teal/30 text-foster-teal'
                  : 'text-slate-300 hover:bg-slate-800/80'
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
        {isParentOrTeacher && (
          <NavLink
            to="/app/admin"
            className={({ isActive }) =>
              [
                'whitespace-nowrap rounded-full px-3 py-1 font-semibold',
                isActive
                  ? 'bg-foster-pink/30 text-foster-pink'
                  : 'text-foster-pink hover:bg-slate-800/80'
              ].join(' ')
            }
          >
            Admin
          </NavLink>
        )}
      </nav>
    </header>
  );
};

