import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import "./admin.css";

// Lazy load pages so each page bundle is only downloaded when visited
const Dashboard = lazy(() => import("./pages/Dashboard"));
const EducationalPosts = lazy(() => import("./pages/EducationalPosts"));
const Attendance = lazy(() => import("./pages/Attendance"));
const Timetable = lazy(() => import("./pages/Timetable"));
const StudyPlanner = lazy(() => import("./pages/StudyPlanner"));
const Events = lazy(() => import("./pages/Events"));
const Profile = lazy(() => import("./pages/Profile"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminEvents = lazy(() => import("./pages/AdminEvents"));

function Layout() {
  return (
    <div className="app">
      <Navbar />
      <Sidebar />

      <main className="main-content">
        <Suspense
          fallback={
            <div className="page-container">
              <div className="page-card">
                <p>Loading page...</p>
              </div>
            </div>
          }
        >
          <Routes>
          {/* Student-only pages */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredRole="student">
                <Dashboard />
              </ProtectedRoute>
            }
          />

          

            <Route
  path="/educational-posts"
  element={
    <ProtectedRoute requiredRole="student">
      <EducationalPosts />
    </ProtectedRoute>
  }
/>

          <Route
            path="/attendance"
            element={
              <ProtectedRoute requiredRole="student">
                <Attendance />
              </ProtectedRoute>
            }
          />

          <Route
            path="/timetable"
            element={
              <ProtectedRoute requiredRole="student">
                <Timetable />
              </ProtectedRoute>
            }
          />

          <Route
            path="/study-planner"
            element={
              <ProtectedRoute requiredRole="student">
                <StudyPlanner />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute requiredRole="student">
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Shared Events page */}
          <Route path="/events" element={<Events />} />

          {/* Admin-only pages */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/events"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminEvents />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              <div className="page-container">
                <div className="page-card">
                  <h1>404</h1>
                  <p>Sorry, this page does not exist.</p>
                </div>
              </div>
            }
          />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
