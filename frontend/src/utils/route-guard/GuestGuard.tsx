import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// project import
import { APP_DEFAULT_PATH } from 'config';
import useAuth from 'hooks/useAuth';

// types
import { GuardProps } from 'types/auth';

// ==============================|| GUEST GUARD ||============================== //

const GuestGuard = ({ children }: GuardProps) => {
  const { isLoggedIn } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!!isLoggedIn) {
      const requestedPath = location?.state?.from;
      const destination =
        typeof requestedPath === 'string' && requestedPath.startsWith('/') && !requestedPath.startsWith('//')
          ? requestedPath
          : APP_DEFAULT_PATH;

      navigate(destination, {
        state: {
          from: ''
        },
        replace: true
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, navigate, location]);

  return children;
};

export default GuestGuard;
