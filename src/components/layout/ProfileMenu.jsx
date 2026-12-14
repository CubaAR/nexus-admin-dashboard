import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { getInitials } from '../../shared/utils/initials';
import { useAuthStore } from '../../store/useAuthStore';
import { useUiStore } from '../../store/useUiStore';
import { ProfileRoleSelector } from './ProfileRoleSelector';
import { usePopoverDismiss } from './hooks/usePopoverDismiss';

export function ProfileMenu() {
  const open = useUiStore((s) => s.activeHeaderMenu === 'profile');
  const toggleHeaderMenu = useUiStore((s) => s.toggleHeaderMenu);
  const closeHeaderMenu = useUiStore((s) => s.closeHeaderMenu);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const navigate = useNavigate();
  const profile = useAuthStore((s) => s.preferences.profile);
  const user = useAuthStore((s) => s.session?.user ?? null);
  const signOut = useAuthStore((s) => s.signOut);
  const role = useAuthStore((s) => s.role);
  const profileName =
    profile.displayName || user?.user_metadata?.full_name || user?.email || 'Admin';

  usePopoverDismiss(open, wrapperRef, triggerRef, closeHeaderMenu);

  return (
    <div className="profile-wrap" ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        className="profile-button"
        onClick={() => toggleHeaderMenu('profile')}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="profile-avatar">{getInitials(profileName)}</span>
        <span className="profile-copy">
          <strong>{profileName}</strong>
          <small>{role}</small>
        </span>
        <ChevronDown size={15} />
      </button>
      {open && (
        <div className="popover profile-popover" role="menu" aria-label="Account menu">
          <div className="popover-user">
            <strong>{profileName}</strong>
            <span>{user?.email ?? profile.email}</span>
          </div>
          <ProfileRoleSelector />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              closeHeaderMenu();
              navigate('/settings');
            }}
          >
            Open profile settings
          </button>
          <button
            type="button"
            role="menuitem"
            className="profile-signout"
            onClick={() => {
              closeHeaderMenu();
              void signOut();
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
