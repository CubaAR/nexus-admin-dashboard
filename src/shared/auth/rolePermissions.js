export const WORKSPACE_ROLES = ['Admin', 'Manager', 'Viewer'];
export const WORKSPACE_ROLE_STORAGE_KEY = 'nexus_workspace_role';
export const DEFAULT_WORKSPACE_ROLE = 'Admin';

export const ROLE_PERMISSIONS = {
  Admin: {
    write: true,
    delete: true,
    billing: true,
  },
  Manager: {
    write: true,
    delete: false,
    billing: false,
  },
  Viewer: {
    write: false,
    delete: false,
    billing: false,
  },
};

export const ACTION_TOOLTIPS = {
  write: 'Requires Admin or Manager role',
  delete: 'Requires Admin role',
  billing: 'Requires Admin role',
};

export function isValidRole(role) {
  return WORKSPACE_ROLES.includes(role);
}

export function canPerform(role, action) {
  if (!role || !action) return false;
  return Boolean(ROLE_PERMISSIONS[role]?.[action]);
}

export function getPermissionTooltip(action) {
  return ACTION_TOOLTIPS[action] ?? 'Requires Admin or Manager role';
}

export function readStoredRole() {
  if (typeof window === 'undefined') return DEFAULT_WORKSPACE_ROLE;
  try {
    const stored = window.localStorage.getItem(WORKSPACE_ROLE_STORAGE_KEY);
    return isValidRole(stored) ? stored : DEFAULT_WORKSPACE_ROLE;
  } catch {
    return DEFAULT_WORKSPACE_ROLE;
  }
}

export function writeStoredRole(role) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WORKSPACE_ROLE_STORAGE_KEY, role);
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}
