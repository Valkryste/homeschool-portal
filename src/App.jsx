import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DailyLesson from './pages/DailyLesson';
import './App.css';

function ProtectedRoute({ children }) {
  const { currentStudent, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!currentStudent) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function AppRoutes() {
  const { currentStudent } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={currentStudent ? <Navigate to="/dashboard" replace /> : <Login />}
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/day/:day"
        element={
          <ProtectedRoute>
            <DailyLesson />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProgressProvider>
          <AppRoutes />
        </ProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
