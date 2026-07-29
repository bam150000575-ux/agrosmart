import { useAuth } from '../context/AuthContext';

export const useCustomAuth = () => {
  const auth = useAuth();
  return {
    ...auth,
    userRole: auth.user?.role || 'Guest'
  };
};
