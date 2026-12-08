import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/useAuth';
import MainLayout from './layouts/MainLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import TeacherDashboardPage from './pages/TeacherDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ClassroomsPage from './pages/ClassroomsPage';
import ClassroomDetailPage from './pages/ClassroomDetailPage';
import AssignmentsPage from './pages/AssignmentsPage';
import StudyMaterialsPage from './pages/StudyMaterialsPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import SubmissionsPage from './pages/SubmissionsPage';
import MarksPage from './pages/MarksPage';

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function RoleDashboardRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'ADMIN') return <Navigate to="/admin-dashboard" replace />;
  if (user.role === 'TEACHER') return <Navigate to="/teacher-dashboard" replace />;
  return <Navigate to="/student-dashboard" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<RoleDashboardRedirect />} />
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRoles={['STUDENT']}>
              <StudentDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute allowedRoles={['TEACHER']}>
              <TeacherDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="/classrooms" element={<ClassroomsPage />} />
        <Route path="/classrooms/:classroomId" element={<ClassroomDetailPage />} />
        <Route path="/assignments" element={<AssignmentsPage />} />
        <Route path="/study-materials" element={<StudyMaterialsPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/submissions" element={<SubmissionsPage />} />
        <Route path="/marks" element={<MarksPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
