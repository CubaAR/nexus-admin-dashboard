import { cloneElement, isValidElement } from 'react';
import { canPerform, getPermissionTooltip } from '../../shared/auth/rolePermissions';
import { useAuthStore } from '../../store/useAuthStore';

export function Can({ action, perform, mode = 'disable', tooltip, className = '', children }) {
  const role = useAuthStore((s) => s.role);
  const targetAction = action ?? perform;
  const allowed = canPerform(role, targetAction);

  if (allowed) {
    return typeof children === 'function' ? children({ allowed: true, role }) : children;
  }

  if (mode === 'hide') {
    return null;
  }

  const resolvedTooltip = tooltip || getPermissionTooltip(targetAction);

  if (typeof children === 'function') {
    return (
      <span
        title={resolvedTooltip}
        aria-disabled="true"
        className={`inline-flex cursor-not-allowed ${className}`.trim()}
      >
        {children({ allowed: false, role, tooltip: resolvedTooltip })}
      </span>
    );
  }

  if (isValidElement(children)) {
    const childClass = [children.props?.className ?? '', 'pointer-events-none opacity-50']
      .filter(Boolean)
      .join(' ');

    const disabledChild = cloneElement(children, {
      disabled: true,
      'aria-disabled': true,
      tabIndex: -1,
      className: childClass,
      onClick: undefined,
    });

    return (
      <span
        title={resolvedTooltip}
        className={`inline-flex cursor-not-allowed ${className}`.trim()}
      >
        {disabledChild}
      </span>
    );
  }

  return (
    <span
      title={resolvedTooltip}
      aria-disabled="true"
      className={`inline-flex cursor-not-allowed opacity-50 ${className}`.trim()}
    >
      {children}
    </span>
  );
}
