import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) =>
  localStorage.getItem("token") ? children : <Navigate to="/login" replace />;