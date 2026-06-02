/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react';
import { AuthContext } from './authContext.js';
import {
  getToken,
  logoutService,
  getUsername,
} from '../services/authService.js';

export default function AuthProvider({ children }) {
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = getToken();
    const username = getUsername();

    if (token) {
      setIsLogged(true);
      setUser(username);
    }
  }, []);

  function login() {
    const username = getUsername();
    setIsLogged(true);
    setUser(username);
  }

  function logout() {
    setIsLogged(false);
    setUser(null);
    logoutService();
  }

  return (
    <AuthContext.Provider value={{ isLogged, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
