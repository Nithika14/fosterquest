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

const SignupPage = () => {
  const { login, loginWithGoogle } = useAuth();
  const [role, setRole] = useState('student');
  const [googleError, setGoogleError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name) next.name = 'Name is required.';
    if (!form.email) next.email = 'Email is required.';
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = 'Please enter a valid email.';
    if (!form.password || form.password.length < 6) {
      next.password = 'Password should be at least 6 characters.';
    }
    if (form.password !== form.confirm) {
      next.confirm = 'Passwords must match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    login({ role, email: form.email, name: form.name });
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
            <Badge color="purple" className="mx-auto">
              Create your FosterQuest space
            </Badge>
            <h2 className="font-display text-2xl font-semibold text-slate-50">
              Who are you signing up as?
            </h2>
            <p className="text-xs text-slate-300">
              We keep the layout simple and calm, while giving each role the tools they
              need.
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
                    ? 'bg-foster-pink/30 text-foster-pink border border-foster-pink/60'
                    : 'bg-slate-800/80 text-slate-300 border border-slate-700/70 hover:bg-slate-700/80'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="block text-xs text-slate-300 space-y-1">
              <span>Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
              />
              {errors.name && (
                <span className="text-[11px] text-foster-pink">{errors.name}</span>
              )}
            </label>

            <label className="block text-xs text-slate-300 space-y-1">
              <span>Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
              />
              {errors.email && (
                <span className="text-[11px] text-foster-pink">{errors.email}</span>
              )}
            </label>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <label className="block text-xs text-slate-300 space-y-1">
                <span>Password</span>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
                />
                {errors.password && (
                  <span className="text-[11px] text-foster-pink">
                    {errors.password}
                  </span>
                )}
              </label>

              <label className="block text-xs text-slate-300 space-y-1">
                <span>Confirm Password</span>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={(e) => updateField('confirm', e.target.value)}
                  className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
                />
                {errors.confirm && (
                  <span className="text-[11px] text-foster-pink">
                    {errors.confirm}
                  </span>
                )}
              </label>
            </div>

            <Button type="submit" className="w-full mt-2">
              Create {role} account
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
                  setGoogleError(err?.message || 'Google sign-up failed. Try again.');
                } finally {
                  setGoogleLoading(false);
                }
              }}
            >
              {googleLoading ? 'Signing up…' : 'Sign up with Google'}
            </Button>
            {googleError && (
              <p className="text-[11px] text-foster-pink">{googleError}</p>
            )}
          </form>

          <div className="flex justify-between text-xs text-slate-300 pt-1">
            <span className="opacity-80">
              We keep visuals gentle and distraction aware.
            </span>
            <Link to="/login" className="font-semibold text-foster-teal hover:underline">
              Already have an account?
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default SignupPage;

