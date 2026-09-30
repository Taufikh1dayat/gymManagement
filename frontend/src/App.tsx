import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { RefreshCw } from 'lucide-react';

// Public Pages (Lazy Loaded)
const HomePage = lazy(() => import('./pages/public/HomePage').then(m => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/public/AboutPage').then(m => ({ default: m.AboutPage })));
const PricingPage = lazy(() => import('./pages/public/PricingPage').then(m => ({ default: m.PricingPage })));
const ClassesPage = lazy(() => import('./pages/public/ClassesPage').then(m => ({ default: m.ClassesPage })));
const TrainersPage = lazy(() => import('./pages/public/TrainersPage').then(m => ({ default: m.TrainersPage })));
const FacilitiesPage = lazy(() => import('./pages/public/FacilitiesPage').then(m => ({ default: m.FacilitiesPage })));
const ContactPage = lazy(() => import('./pages/public/ContactPage').then(m => ({ default: m.ContactPage })));

// Auth Pages (Lazy Loaded)
const LoginPage = lazy(() => import('./pages/auth/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage').then(m => ({ default: m.RegisterPage })));

// Dashboard Pages (Lazy Loaded)
const AdminDashboard = lazy(() => import('./pages/dashboard/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const StaffDashboard = lazy(() => import('./pages/dashboard/StaffDashboard').then(m => ({ default: m.StaffDashboard })));
const TrainerDashboard = lazy(() => import('./pages/dashboard/TrainerDashboard').then(m => ({ default: m.TrainerDashboard })));
const MemberDashboard = lazy(() => import('./pages/dashboard/MemberDashboard').then(m => ({ default: m.MemberDashboard })));

// Admin Management Pages (Lazy Loaded)
const ManageMembersPage = lazy(() => import('./pages/dashboard/ManageMembersPage').then(m => ({ default: m.ManageMembersPage })));
const ManagePlansPage = lazy(() => import('./pages/dashboard/ManagePlansPage').then(m => ({ default: m.ManagePlansPage })));
const ManageClassesPage = lazy(() => import('./pages/dashboard/ManageClassesPage').then(m => ({ default: m.ManageClassesPage })));
const ManagePaymentsPage = lazy(() => import('./pages/dashboard/ManagePaymentsPage').then(m => ({ default: m.ManagePaymentsPage })));

const PageLoadingFallback: React.FC = () => (
  <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-zinc-400 space-y-4">
    <RefreshCw className="w-8 h-8 text-gold-400 animate-spin" />
    <span className="text-xs font-mono tracking-widest uppercase">MEMUAT KONTEN KINETIC...</span>
  </div>
);

export const App: React.FC = () => {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/classes" element={<ClassesPage />} />
      <Route path="/trainers" element={<TrainersPage />} />
      <Route path="/facilities" element={<FacilitiesPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* Auth Pages */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected Dashboard Routes */}
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/staff"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <StaffDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/trainer"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'TRAINER']}>
            <TrainerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/member"
        element={
          <ProtectedRoute allowedRoles={['MEMBER', 'ADMIN']}>
            <MemberDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin Management Pages */}
      <Route
        path="/dashboard/manage/members"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <ManageMembersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/manage/plans"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <ManagePlansPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/manage/classes"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <ManageClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/manage/payments"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <ManagePaymentsPage />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  );
};

export default App;
