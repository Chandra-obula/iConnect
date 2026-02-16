import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import { PageLoader } from './components/ui/Spinner';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Attendance = lazy(() => import('./pages/Attendance'));
const Announcements = lazy(() => import('./pages/Announcements'));
const KnowledgeBase = lazy(() => import('./pages/KnowledgeBase'));
const Blogs = lazy(() => import('./pages/Blogs'));
const Surveys = lazy(() => import('./pages/Surveys'));
const Polls = lazy(() => import('./pages/Polls'));
const NewsFeed = lazy(() => import('./pages/NewsFeed'));
const Notifications = lazy(() => import('./pages/Notifications'));
const Profile = lazy(() => import('./pages/Profile'));
const AdminCenter = lazy(() => import('./pages/Admin'));

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/surveys" element={<Surveys />} />
          <Route path="/polls" element={<Polls />} />
          <Route path="/news" element={<NewsFeed />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<AdminCenter />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
