import React, { useEffect } from "react";
import useAuthorize from "../features/authentication/useAuthorize";
import { replace, useNavigate } from "react-router-dom";
import Loading from "../ui/Loading";
function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  //   1.load the Authenticated user
  const { isLoading, isAuthenticated, isAuthorized, isVerified } =
    useAuthorize();
  // 2.check if is Authorized or not
  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/auth");
    if (!isVerified && !isLoading) navigate("/not-access");
    if (!isAuthorized && !isLoading) navigate("/not-access", { replace: true });
  }, [isAuthenticated, isAuthorized, isLoading, navigate,isVerified]);
  //   3.while loading show loading
  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen bg-secondary-100">
        <Loading />
      </div>
    );
  // 4.render the app if isAuthonticated and isAuthorized is true
  if (isAuthenticated && isAuthorized) return children;
}

export default ProtectedRoute;
