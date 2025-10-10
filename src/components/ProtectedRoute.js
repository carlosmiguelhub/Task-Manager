import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

const ProtectedRoute = ({ children }) => {
  const user = auth.currentUser;

  // If no user logged in → redirect to login
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // If logged in → show the page
  return children;
};

export default ProtectedRoute;
