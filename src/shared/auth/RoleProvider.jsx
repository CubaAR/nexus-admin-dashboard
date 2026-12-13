import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  canPerform,
  isValidRole,
  readStoredRole,
  WORKSPACE_ROLES,
  writeStoredRole,
} from './rolePermissions';

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [role, setRoleState] = useState(readStoredRole);

  const setRole = useCallback((nextRole) => {
    if (!isValidRole(nextRole)) return;
    writeStoredRole(nextRole);
    setRoleState(nextRole);
  }, []);

  const can = useCallback((action) => canPerform(role, action), [role]);

  const value = useMemo(
    () => ({
      role,
      roles: WORKSPACE_ROLES,
      setRole,
      can,
    }),
    [role, setRole, can],
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
