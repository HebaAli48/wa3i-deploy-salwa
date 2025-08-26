import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { ROLES } from "./localization";

const useAuthenticate = () => {
  const { token, user, isLogged } = useSelector((state) => state.auth);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEDITOR, setIsEDITOR] = useState(false);
  const location = useLocation();
  const isAuthenticated = !!token;

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role) {
      // Set individual states based on the role
      setIsAdmin(role === ROLES.ADMIN);
      setIsEDITOR(role === ROLES.SPECIAL_SESSION_ADMIN);
    }
  }, [user, location]);

  return {
    isAuthenticated,
    token,
    user,
    isLogged,
    isAdmin,
    isEDITOR,
  };
};

export default useAuthenticate;
