import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { PricingPage } from './pages/public/PricingPage';
import { ClassesPage } from './pages/public/ClassesPage';
import { TrainersPage } from './pages/public/TrainersPage';
import { FacilitiesPage } from './pages/public/FacilitiesPage';
import { ContactPage } from './pages/public/ContactPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { StaffDashboard } from './pages/dashboard/StaffDashboard';
import { TrainerDashboard } from './pages/dashboard/TrainerDashboard';
import { MemberDashboard } from './pages/dashboard/MemberDashboard';
import { ManageMembersPage } from './pages/dashboard/ManageMembersPage';
import { ManagePlansPage } from './pages/dashboard/ManagePlansPage';
import { ManageClassesPage } from './pages/dashboard/ManageClassesPage';
import { ManagePaymentsPage } from './pages/dashboard/ManagePaymentsPage';
import { ProtectedRoute } from './components/common/ProtectedRoute';

export const App: React.FC = () => {
  return (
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
  );
};

export default App;
