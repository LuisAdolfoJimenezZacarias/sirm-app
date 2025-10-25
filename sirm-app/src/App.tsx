import React from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import { Login } from './pages/login';
import { Dashboard } from './pages/dashboard';
import { Patients } from './pages/patients';
import { Referrals } from './pages/referrals';
import { CounterReferrals } from './pages/counter-referrals';
import { Layout } from './components/layout';
import { DoctorLayout } from './components/doctor-layout';
import { AdminLayout } from './components/admin-layout';
import { DirectorLayout } from './components/director-layout';
import { PatientLayout } from './components/patient-layout';
import { AdminDashboard } from './pages/admin/dashboard';
import { AdminUsers } from './pages/admin/users';
import { AdminAppointments } from './pages/admin/appointments';
import { AdminDocuments } from './pages/admin/documents';
import { DirectorDashboard } from './pages/director/dashboard';
import { DirectorReports } from './pages/director/reports';
import { DirectorAuthorizations } from './pages/director/authorizations';
import { PatientDashboard } from './pages/patient/dashboard';
import { PatientAppointments } from './pages/patient/appointments';
import { AuthProvider, useAuth } from './context/auth-context';

// Protected route component
const ProtectedRoute = ({ children, ...rest }: any) => {
  const { isAuthenticated } = useAuth();
  
  return (
    <Route
      {...rest}
      render={({ location }) =>
        isAuthenticated ? (
          children
        ) : (
          <Redirect
            to={{
              pathname: "/login",
              state: { from: location }
            }}
          />
        )
      }
    />
  );
};

export default function App() {
  const { user } = useAuth();
  
  // Redirect to role-specific dashboard after login
  const getHomePath = () => {
    if (!user) return '/login';
    
    switch (user.role) {
      case 'doctor': return '/doctor/dashboard';
      case 'admin': return '/admin/dashboard';
      case 'director': return '/director/dashboard';
      case 'patient': return '/patient/dashboard';
      default: return '/dashboard';
    }
  };

  return (
    <AuthProvider>
      <Switch>
        <Route path="/login">
          <Login />
        </Route>
        
        {/* Doctor Routes */}
        <ProtectedRoute path="/doctor/dashboard">
          <DoctorLayout>
            <Dashboard />
          </DoctorLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/doctor/patients">
          <DoctorLayout>
            <Patients />
          </DoctorLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/doctor/referrals">
          <DoctorLayout>
            <Referrals />
          </DoctorLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/doctor/counter-referrals">
          <DoctorLayout>
            <CounterReferrals />
          </DoctorLayout>
        </ProtectedRoute>
        
        {/* Admin Routes */}
        <ProtectedRoute path="/admin/dashboard">
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/admin/users">
          <AdminLayout>
            <AdminUsers />
          </AdminLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/admin/appointments">
          <AdminLayout>
            <AdminAppointments />
          </AdminLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/admin/documents">
          <AdminLayout>
            <AdminDocuments />
          </AdminLayout>
        </ProtectedRoute>
        
        {/* Director Routes */}
        <ProtectedRoute path="/director/dashboard">
          <DirectorLayout>
            <DirectorDashboard />
          </DirectorLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/director/reports">
          <DirectorLayout>
            <DirectorReports />
          </DirectorLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/director/authorizations">
          <DirectorLayout>
            <DirectorAuthorizations />
          </DirectorLayout>
        </ProtectedRoute>
        
        {/* Patient Routes */}
        <ProtectedRoute path="/patient/dashboard">
          <PatientLayout>
            <PatientDashboard />
          </PatientLayout>
        </ProtectedRoute>
        <ProtectedRoute path="/patient/appointments">
          <PatientLayout>
            <PatientAppointments />
          </PatientLayout>
        </ProtectedRoute>
        
        {/* Legacy Routes */}
        <ProtectedRoute path="/dashboard">
          <Layout>
            <Dashboard />
          </Layout>
        </ProtectedRoute>
        <ProtectedRoute path="/patients">
          <Layout>
            <Patients />
          </Layout>
        </ProtectedRoute>
        <ProtectedRoute path="/referrals">
          <Layout>
            <Referrals />
          </Layout>
        </ProtectedRoute>
        <ProtectedRoute path="/counter-referrals">
          <Layout>
            <CounterReferrals />
          </Layout>
        </ProtectedRoute>
        
        {/* Default redirect based on user role */}
        <Route exact path="/">
          <Redirect to={getHomePath()} />
        </Route>
      </Switch>
    </AuthProvider>
  );
}