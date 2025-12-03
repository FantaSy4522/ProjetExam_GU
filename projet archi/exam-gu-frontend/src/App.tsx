import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { Toaster } from 'sonner';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Users } from './pages/admin/Users';
import { Courses } from './pages/admin/Courses';
import { Sessions } from './pages/admin/Sessions';
import Enrollments from './pages/admin/Enrollments';
import CourseAssignments from './pages/admin/CourseAssignments';

// Configuration React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Route publique */}
            <Route path="/login" element={<Login />} />

            {/* Routes protégées avec Layout */}
            <Route
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              {/* Redirect root to dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              {/* Routes communes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />

              {/* Routes Admin */}
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <Users />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/courses"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <Courses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/sessions"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <Sessions />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/enrollments"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <Enrollments />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/assignments"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <CourseAssignments />
                  </ProtectedRoute>
                }
              />

              {/* Routes Teacher (à implémenter) */}
              <Route
                path="/teacher/exams"
                element={
                  <ProtectedRoute allowedRoles={['TEACHER']}>
                    <div className="text-center py-12">
                      <p className="text-gray-600">Page Examens Enseignant - À implémenter</p>
                    </div>
                  </ProtectedRoute>
                }
              />

              {/* Routes Student (à implémenter) */}
              <Route
                path="/student/exams"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <div className="text-center py-12">
                      <p className="text-gray-600">Page Examens Étudiant - À implémenter</p>
                    </div>
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-gray-900">404</h1>
                    <p className="text-gray-600 mt-4">Page non trouvée</p>
                    <a href="/" className="btn-primary mt-6 inline-block">
                      Retour à l'accueil
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>
        </BrowserRouter>

        {/* Toast Notifications */}
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
