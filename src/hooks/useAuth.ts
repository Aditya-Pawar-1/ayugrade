import { useAuth as useAuthContext } from '@/contexts/AuthContext';

// Re-export the useAuth hook from context
export const useAuth = useAuthContext;

// Additional auth-related hooks can be added here
export function useUser() {
  const { user } = useAuthContext();
  return user;
}

export function useAuthLoading() {
  const { loading } = useAuthContext();
  return loading;
}

export function useAuthError() {
  const { error } = useAuthContext();
  return error;
}
