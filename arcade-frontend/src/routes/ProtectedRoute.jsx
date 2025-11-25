import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const guest = localStorage.getItem("guest") === "true";

  // Allow access if there's a token (authenticated) or if user is a guest
  if (!token && !guest) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
