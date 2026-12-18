import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Prevent users from accessing the dashboard without logging in.
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  // Redirect unauthenticated users to the login page.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Display the protected page for authenticated users.
  return children;
};

export default ProtectedRoute;