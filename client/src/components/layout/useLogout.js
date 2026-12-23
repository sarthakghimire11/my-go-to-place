import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export function useLogout() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  return async (options) => {
    navigate('/');
    await signOut(options);
  };
}
