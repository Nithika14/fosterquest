import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/logo.svg';
import { Button } from '../components/ui/Button';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-soft-gradient flex items-center justify-center px-4">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 md:flex-row md:gap-16">
        <motion.div
          className="relative"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 15 }}
        >
          <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-tr from-foster-pink/20 via-foster-purple/15 to-foster-teal/25 blur-3xl" />
          <div className="relative rounded-[2.5rem] bg-slate-950/90 border border-slate-800/80 p-6 shadow-soft">
            <motion.img
              src={logo}
              alt="FosterQuest Logo"
              className="h-40 w-40 md:h-48 md:w-48"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>

        <motion.div
          className="space-y-5 text-center md:text-left"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-slate-50 leading-tight">
            Empowering Young Minds
            <br />
            <span className="bg-gradient-to-r from-foster-pink via-foster-purple to-foster-teal bg-clip-text text-transparent">
              with Focused Learning
            </span>
          </h1>
          <p className="max-w-xl text-sm md:text-base text-slate-200/90">
            FosterQuest is a playful, ADHD-friendly learning platform for classes 1–5.
            Soft visuals, bite-sized lessons, and focus-building games help children learn
            without feeling overwhelmed.
          </p>
          <div className="flex flex-col items-center gap-3 md:flex-row">
            <Button className="w-full md:w-auto" onClick={() => navigate('/login')}>
              Get Started
            </Button>
            <button
              className="text-xs text-slate-300 underline-offset-4 hover:underline"
              onClick={() => navigate('/signup')}
            >
              New here? Create a FosterQuest account
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;

