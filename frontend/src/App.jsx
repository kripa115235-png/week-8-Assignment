import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// Import authentication components and pages.
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

// Redirect users depending on their authentication status.
const HomeRedirect = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Navigate
      to={isAuthenticated ? "/dashboard" : "/login"}
      replace
    />
  );
};
// Define all application routes.
const AppRoutes = () => {
  return (
    <Routes>
      {/* Redirect the home page to login or dashboard. */}
      <Route path="/" element={<HomeRedirect />} />

      {/* Public login page. */}
      <Route path="/login" element={<Login />} />

      {/* Public registration page. */}
      <Route path="/signup" element={<Signup />} />

      {/* Protected dashboard page. */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Redirect unknown URLs to the home page. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
// Main application component.
function App() {
  return (
    // Share authentication information throughout the application.
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
export default App;