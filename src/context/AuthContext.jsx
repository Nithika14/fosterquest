import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, provider } from '../firebase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setAuthLoading(false);
        return;
      }
      try {
        const profileSnap = await getDoc(doc(db, 'users', firebaseUser.uid));
        const profile = profileSnap.data();
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email,
          name: profile?.name ?? firebaseUser.displayName ?? 'Explorer',
          role: profile?.role ?? 'student',
          grade: profile?.grade ?? null
        });
      } catch {
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName ?? 'Explorer',
          role: 'student',
          grade: null
        });
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = ({ role, email, name }) => {
    const sanitizedRole = role || 'student';
    const newUser = {
      id: 'demo-user',
      role: sanitizedRole,
      email,
      name: name || 'Explorer'
    };
    setUser(newUser);
    navigate('/app/dashboard', { replace: true });
  };

  const loginWithGoogle = async (selectedRole = 'student') => {
    try {
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;
      await setDoc(doc(db, 'users', firebaseUser.uid), {
        name: firebaseUser.displayName ?? firebaseUser.email?.split('@')[0] ?? 'Explorer',
        email: firebaseUser.email,
        role: selectedRole,
        createdAt: new Date()
      }, { merge: true });
      navigate('/app/dashboard', { replace: true });
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      navigate('/login', { replace: true });
    } catch (error) {
      console.error(error);
      setUser(null);
      navigate('/login', { replace: true });
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    authLoading,
    login,
    loginWithGoogle,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return ctx;
};
