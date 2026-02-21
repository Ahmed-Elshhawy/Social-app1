import React, { createContext, useEffect, useState } from "react";
import { getLoggedUser } from "../Services/LoginApi";

export const AuthContext = createContext();

export function AuthContextProvider({ children }) {
  const [userToken, setUserToken] = useState(localStorage.getItem("token"));
  const [userData, setUserData] = useState(null);

  async function fetchUser() {
    if (!userToken) return;
    try {
      const response = await getLoggedUser();
      if (response.success) {
        setUserData({ ...response.data.user, token: userToken });
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchUser();
  }, [userToken]);

  return (
    <AuthContext.Provider
      value={{ userToken, setUserToken, userData, setUserData }}
    >
      {children}
    </AuthContext.Provider>
  );
}
