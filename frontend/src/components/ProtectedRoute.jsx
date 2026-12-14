import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
   const token = localStorage.getItem("token");

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";
    
     // Check authentication
    const isAuthenticated = Boolean(token) && isLoggedIn;

    return isAuthenticated
        ? <Outlet />
        : <Navigate to="/login" replace />;

};

export default ProtectedRoute;

