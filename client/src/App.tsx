import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { HomePage } from './pages/HomePage';
import { DepartmentsListPage } from './pages/DepartmentsListPage';
import { DepartmentDetailPage } from './pages/DepartmentDetailPage';
import { FacultyDirectoryPage } from './pages/FacultyDirectoryPage';
import { FacultyProfilePage } from './pages/FacultyProfilePage';
import {
  CampusTourPage, InterviewsListPage, InterviewDetailPage, ResearchPage,
  AdmissionsPage, AboutPage, EventsNoticesPage, GalleryPage, ContactPage
} from './pages/CampusExperiencePages';
import {
  PlacementsOverviewPage, PlacementStatsPage, DepartmentPlacementsPage,
  CompanyDirectoryPage, CompanyDetailPage, PlacementSubPage
} from './pages/PlacementPortalPages';
import { PortalAuthPage, PortalHubPage } from './pages/portals/PortalAuthPage';
import { StudentPortal } from './pages/portals/StudentPortal';
import { FacultyPortal } from './pages/portals/FacultyPortal';
import { AdminPortal } from './pages/portals/AdminPortal';

const STUDENT_SECTIONS = [
  'dashboard', 'profile', 'attendance', 'timetable', 'results', 'assignments',
  'study-material', 'examinations', 'fees', 'scholarships', 'internships',
  'placements', 'notices', 'settings'
];

const FACULTY_SECTIONS = [
  'dashboard', 'profile', 'classes', 'attendance', 'assignments',
  'students', 'notices', 'study-material', 'settings'
];

const ADMIN_SECTIONS = [
  'dashboard', 'users', 'students', 'faculty', 'departments', 'courses',
  'admissions', 'placements', 'companies', 'notices', 'events', 'gallery',
  'videos', 'interviews', 'research', 'settings'
];

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            {/* Public University Ecosystem */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/departments" element={<DepartmentsListPage />} />
            <Route path="/departments/:slug" element={<DepartmentDetailPage />} />

            {/* Faculty Directory & Profiles */}
            <Route path="/academics/faculty" element={<FacultyDirectoryPage />} />
            <Route path="/academics/faculty/:slug" element={<FacultyProfilePage />} />

            {/* Placement & Career Portal */}
            <Route path="/placements" element={<PlacementsOverviewPage />} />
            <Route path="/placements/statistics" element={<PlacementStatsPage />} />
            <Route path="/placements/departments" element={<DepartmentPlacementsPage />} />
            <Route path="/placements/departments/:slug" element={<DepartmentPlacementsPage />} />
            <Route path="/placements/companies" element={<CompanyDirectoryPage />} />
            <Route path="/placements/companies/:slug" element={<CompanyDetailPage />} />
            <Route path="/placements/internships" element={<PlacementSubPage section="internships" />} />
            <Route path="/placements/training" element={<PlacementSubPage section="training" />} />
            <Route path="/placements/cdc" element={<PlacementSubPage section="cdc" />} />
            <Route path="/placements/alumni" element={<PlacementSubPage section="alumni" />} />
            <Route path="/placements/process" element={<PlacementSubPage section="process" />} />
            <Route path="/placements/reports" element={<PlacementSubPage section="reports" />} />

            {/* Campus Experiences */}
            <Route path="/campus-tour" element={<CampusTourPage />} />
            <Route path="/interviews" element={<InterviewsListPage />} />
            <Route path="/interviews/:slug" element={<InterviewDetailPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/events" element={<EventsNoticesPage />} />
            <Route path="/notices" element={<EventsNoticesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Student Portal (All 18 Routes) */}
            <Route path="/student" element={<PortalHubPage role="student" />} />
            <Route path="/student/login" element={<PortalAuthPage role="student" mode="login" />} />
            <Route path="/student/register" element={<PortalAuthPage role="student" mode="register" />} />
            <Route path="/student/forgot-password" element={<PortalAuthPage role="student" mode="forgot-password" />} />
            {STUDENT_SECTIONS.map((sec) => (
              <Route
                key={`student-${sec}`}
                path={`/student/${sec}`}
                element={<ProtectedRoute role="student"><StudentPortal section={sec} /></ProtectedRoute>}
              />
            ))}

            {/* Faculty Portal (All 13 Routes) */}
            <Route path="/faculty" element={<PortalHubPage role="faculty" />} />
            <Route path="/faculty/login" element={<PortalAuthPage role="faculty" mode="login" />} />
            <Route path="/faculty/register" element={<PortalAuthPage role="faculty" mode="register" />} />
            <Route path="/faculty/forgot-password" element={<PortalAuthPage role="faculty" mode="forgot-password" />} />
            {FACULTY_SECTIONS.map((sec) => (
              <Route
                key={`faculty-${sec}`}
                path={`/faculty/${sec}`}
                element={<ProtectedRoute role="faculty"><FacultyPortal section={sec} /></ProtectedRoute>}
              />
            ))}

            {/* Admin Portal (All 17 Routes) */}
            <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
            <Route path="/admin/login" element={<PortalAuthPage role="admin" mode="login" />} />
            {ADMIN_SECTIONS.map((sec) => (
              <Route
                key={`admin-${sec}`}
                path={`/admin/${sec}`}
                element={<ProtectedRoute role="admin"><AdminPortal section={sec} /></ProtectedRoute>}
              />
            ))}

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}
