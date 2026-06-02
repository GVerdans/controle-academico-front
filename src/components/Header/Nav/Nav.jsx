import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/useAuth';

export default function Nav() {
  const { isLogged, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }
  return (
    <div className="border-b-4 h-10 flex items-center justify-center bg-gray-700">
      <div className="flex items-center justify-center gap-5">
        {isLogged && (
          <button
            onClick={handleLogout}
            className="text-red-500 font-bold p-2 rounded hover:text-red-700 cursor-pointer">
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
