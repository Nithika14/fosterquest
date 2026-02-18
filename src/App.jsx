import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute, StudentOnlyRoute } from './components/layout/ProtectedRoute';
import { FloatingAssistant } from './components/FloatingAssistant';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import SubjectsPage from './pages/SubjectsPage';
import LessonsPage from './pages/LessonsPage';
import GamesPage from './pages/GamesPage';
import AchievementsPage from './pages/AchievementsPage';
import SocialSkillsPage from './pages/SocialSkillsPage';
import ProgressPage from './pages/ProgressPage';
import FeedbackPage from './pages/FeedbackPage';
import ParentTeacherDashboardPage from './pages/ParentTeacherDashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import { useAuth } from './hooks/useAuth';

function DashboardOrAdminPage() {
  const { user } = useAuth();
  const isParentOrTeacher = user?.role === 'parent' || user?.role === 'teacher';
  return isParentOrTeacher ? <ParentTeacherDashboardPage /> : <DashboardPage />;
}

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.23, ease: 'easeOut' }}
    className="space-y-5"
  >
    {children}
  </motion.div>
);

const App = () => {
  const location = useLocation();

  return (
    <>
      <FloatingAssistant />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <LandingPage />
              </PageWrapper>
            }
          />
          <Route
            path="/login"
            element={
              <PageWrapper>
                <LoginPage />
              </PageWrapper>
            }
          />
          <Route
            path="/signup"
            element={
              <PageWrapper>
                <SignupPage />
              </PageWrapper>
            }
          />
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route
              path="dashboard"
              element={
                <PageWrapper>
                  <DashboardOrAdminPage />
                </PageWrapper>
              }
            />
            <Route
              path="subjects"
              element={
                <StudentOnlyRoute>
                  <PageWrapper>
                    <SubjectsPage />
                  </PageWrapper>
                </StudentOnlyRoute>
              }
            />
            <Route
              path="lessons"
              element={
                <StudentOnlyRoute>
                  <PageWrapper>
                    <LessonsPage />
                  </PageWrapper>
                </StudentOnlyRoute>
              }
            />
            <Route
              path="games"
              element={
                <StudentOnlyRoute>
                  <PageWrapper>
                    <GamesPage />
                  </PageWrapper>
                </StudentOnlyRoute>
              }
            />
            <Route
              path="achievements"
              element={
                <PageWrapper>
                  <AchievementsPage />
                </PageWrapper>
              }
            />
            <Route
              path="social"
              element={
                <PageWrapper>
                  <SocialSkillsPage />
                </PageWrapper>
              }
            />
            <Route
              path="progress"
              element={
                <PageWrapper>
                  <ProgressPage />
                </PageWrapper>
              }
            />
            <Route
              path="feedback"
              element={
                <PageWrapper>
                  <FeedbackPage />
                </PageWrapper>
              }
            />
            <Route
              path="admin"
              element={
                <ProtectedRoute allowedRoles={['parent', 'teacher']}>
                  <PageWrapper>
                    <ParentTeacherDashboardPage />
                  </PageWrapper>
                </ProtectedRoute>
              }
            />
          </Route>

          <Route
            path="*"
            element={
              <PageWrapper>
                <NotFoundPage />
              </PageWrapper>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
};

export default App;

