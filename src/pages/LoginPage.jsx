import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../hooks/useAuth';

const roles = [
  { id: 'student', label: 'Student' },
  { id: 'parent', label: 'Parent' },
  { id: 'teacher', label: 'Teacher' }
];

const LoginPage = () => {
  const { login, loginWithGoogle } = useAuth();
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [googleError, setGoogleError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const validate = () => {
    const next = {};
    if (!email) next.email = 'Email is required.';
    if (!password) next.password = 'Password is required.';
    if (password && password.length < 6) {
      next.password = 'Password should be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    login({ role, email, name: email.split('@')[0] || 'Explorer' });
  };

  return (
    <div className="min-h-screen bg-soft-gradient flex items-center justify-center px-4">
      <motion.div
        className="max-w-md w-full"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="space-y-6">
          <div className="space-y-2 text-center">
            <Badge color="teal" className="mx-auto">
              Welcome back to FosterQuest
            </Badge>
            <h2 className="font-display text-2xl font-semibold text-slate-50">
              Choose how you&apos;d like to sign in
            </h2>
            <p className="text-xs text-slate-300">
              Different views for students, parents, and teachers – all built for calmer,
              focused learning.
            </p>
          </div>

          <div className="flex justify-center gap-2">
            {roles.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  role === r.id
                    ? 'bg-foster-teal/30 text-foster-teal border border-foster-teal/60'
                    : 'bg-slate-800/80 text-slate-300 border border-slate-700/70 hover:bg-slate-700/80'
                }`}
              >
                {r.label} Login
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-xs text-slate-300 space-y-1">
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
              />
              {errors.email && (
                <span className="text-[11px] text-foster-pink">{errors.email}</span>
              )}
            </label>

            <label className="block text-xs text-slate-300 space-y-1">
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
              />
              {errors.password && (
                <span className="text-[11px] text-foster-pink">{errors.password}</span>
              )}
            </label>

            <Button type="submit" className="w-full mt-2">
              Log in as {role}
            </Button>

            <Button
              type="button"
              variant="secondary"
              className="w-full text-xs"
              disabled={googleLoading}
              onClick={async () => {
                setGoogleError('');
                setGoogleLoading(true);
                try {
                  await loginWithGoogle(role);
                } catch (err) {
                  setGoogleError(err?.message || 'Google sign-in failed. Try again.');
                } finally {
                  setGoogleLoading(false);
                }
              }}
            >
              {googleLoading ? 'Signing in…' : 'Continue with Google'}
            </Button>
            {googleError && (
              <p className="text-[11px] text-foster-pink">{googleError}</p>
            )}
          </form>

          <div className="flex justify-between text-xs text-slate-300 pt-1">
            <span className="opacity-80">Forgot password? Ask your grown-up or teacher.</span>
            <Link to="/signup" className="font-semibold text-foster-teal hover:underline">
              Sign up
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default LoginPage;

