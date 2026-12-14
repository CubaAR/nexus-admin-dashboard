import { useRef } from 'react';
import { Bell, Check, CheckCheck, Package, ShoppingCart, Users } from 'lucide-react';
import { useUiStore } from '../../store/useUiStore';
import { useNotifications } from './hooks/useNotifications';
import { usePopoverDismiss } from './hooks/usePopoverDismiss';

export function NotificationsMenu() {
  const open = useUiStore((s) => s.activeHeaderMenu === 'notifications');
  const toggleHeaderMenu = useUiStore((s) => s.toggleHeaderMenu);
  const closeHeaderMenu = useUiStore((s) => s.closeHeaderMenu);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const { activeNotices, anyTypeEnabled, readIds, unread, markRead, markAllRead } =
    useNotifications();

  usePopoverDismiss(open, wrapperRef, triggerRef, closeHeaderMenu);

  return (
    <div className="action-wrap" ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        className="icon-button notification-button"
        aria-label={`Notifications, ${unread} unread`}
        aria-expanded={open}
        onClick={() => toggleHeaderMenu('notifications')}
      >
        <Bell size={18} />
        {unread > 0 && <i className="notification-unread-dot" />}
        {unread > 0 && <span className="notification-count">{unread}</span>}
      </button>
      {open && (
        <div className="popover notification-popover" role="dialog" aria-label="Notifications">
          <div className="notification-heading">
            <span>
              <strong>Notifications</strong>
              <small>{unread} unread</small>
            </span>
            <button onClick={markAllRead} disabled={!unread}>
              <CheckCheck size={14} />
              Mark all read
            </button>
          </div>
          {activeNotices.length ? (
            activeNotices.map((notice) => {
              const read = readIds.includes(notice.id);
              const Icon =
                notice.kind === 'order'
                  ? ShoppingCart
                  : notice.kind === 'product'
                    ? Package
                    : Users;
              return (
                <article className={`notification-item ${read ? 'is-read' : ''}`} key={notice.id}>
                  <span className={`notification-icon notice-${notice.kind}`}>
                    <Icon size={15} />
                  </span>
                  <span className="notification-copy">
                    <strong>{notice.title}</strong>
                    <small>{notice.detail}</small>
                    <time>{notice.when}</time>
                  </span>
                  {!read && (
                    <button
                      className="notification-mark-read"
                      aria-label={`Mark ${notice.title} as read`}
                      title="Mark as read"
                      onClick={() => markRead(notice.id)}
                    >
                      <Check size={14} />
                    </button>
                  )}
                </article>
              );
            })
          ) : anyTypeEnabled ? (
            <div className="notification-empty">
              <Bell size={22} />
              <strong>No workspace activity yet</strong>
              <span>Alerts appear here when orders, low-stock products, or customers arrive.</span>
            </div>
          ) : (
            <div className="notification-empty">
              <Bell size={22} />
              <strong>No notification types enabled</strong>
              <span>Choose activity types in Settings to show workspace notifications.</span>
            </div>
          )}
          <p className="notification-footnote">Live workspace activity</p>
        </div>
      )}
    </div>
  );
}
