import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import LoadingScreen from './components/ui/LoadingScreen';
import ErrorBoundary from './components/ui/ErrorBoundary';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const DiseaseAnalysis = lazy(() => import('./pages/DiseaseAnalysis'));
const MandiTracker = lazy(() => import('./pages/MandiTracker'));
const Assistant = lazy(() => import('./pages/Assistant'));
const Profile = lazy(() => import('./pages/Profile'));
const CropAdvisor = lazy(() => import('./pages/CropAdvisor'));
const NotFound = lazy(() => import('./pages/NotFound'));

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? <Navigate to="/dashboard" replace /> : children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Suspense fallback={<LoadingScreen />}><Home /></Suspense>} />
        <Route path="login" element={<PublicRoute><Suspense fallback={<LoadingScreen />}><Login /></Suspense></PublicRoute>} />
        <Route path="register" element={<PublicRoute><Suspense fallback={<LoadingScreen />}><Register /></Suspense></PublicRoute>} />
        <Route path="dashboard" element={<ProtectedRoute><Suspense fallback={<LoadingScreen />}><Dashboard /></Suspense></ProtectedRoute>} />
        <Route path="disease" element={<ProtectedRoute><Suspense fallback={<LoadingScreen />}><DiseaseAnalysis /></Suspense></ProtectedRoute>} />
        <Route path="mandi" element={<Suspense fallback={<LoadingScreen />}><MandiTracker /></Suspense>} />
        <Route path="assistant" element={<ProtectedRoute><Suspense fallback={<LoadingScreen />}><Assistant /></Suspense></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Suspense fallback={<LoadingScreen />}><Profile /></Suspense></ProtectedRoute>} />
        <Route path="advisor" element={<ProtectedRoute><Suspense fallback={<LoadingScreen />}><CropAdvisor /></Suspense></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#122214',
                color: '#e8f0e8',
                border: '1px solid rgba(78, 160, 80, 0.2)',
                borderRadius: '12px',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '14px'
              },
              success: { iconTheme: { primary: '#4d8550', secondary: '#0a1a0b' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#0a1a0b' } }
            }}
          />
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
