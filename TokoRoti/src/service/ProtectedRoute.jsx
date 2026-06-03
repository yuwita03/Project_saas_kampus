import {
  Navigate,
} from "react-router-dom";

export default function ProtectedRoute({
  children,
  allowedRoles,
}) {

  const token =
    localStorage.getItem(
      "token"
    );

  const role =
    localStorage.getItem(
      "role"
    );

  // BELUM LOGIN
  if (!token) {

    return (
      <Navigate to="/login" />
    );
  }

  // ROLE TIDAK SESUAI
  if (
    allowedRoles &&
    !allowedRoles.includes(role)
  ) {

    return (
      <Navigate to="/" />
    );
  }

  return children;
}