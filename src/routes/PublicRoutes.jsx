import { getToken } from '../services/authService';
import { Navigate } from 'react-router-dom';

export default function PublicRoutes({ children }) {
  const token = getToken();

  if (token) {
    return <Navigate to={'/bem-vindo'} />;
  }

  return children;
}
