import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectRoutes({ children }) {
  if (localStorage.getItem("token") != null) {
    //token =>home..profile..singleposts
    return children;
  } else {
    //login
    return <Navigate to="/" />;
  }
}
