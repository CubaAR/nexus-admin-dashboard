import { CalendarDays, Download } from 'lucide-react';
import { formatDate } from '../../../shared/utils/formatters';
import { useAuthStore } from '../../../store/useAuthStore';
import { DateRangeSelector } from './DateRangeSelector';

export function DashboardHeader({ onExport }) {
  const today = new Date();
  const displayName = useAuthStore((s) => s.preferences.profile.displayName);
  const firstName = displayName.trim().split(/\s+/)[0] || 'there';

  return (
    <div className="overview-heading">
      <div className="overview-welcome">
        <div className="page-eyebrow">
          YOUR WORKSPACE <span className="eyebrow-dot">•</span> OVERVIEW
        </div>
        <h1>
          Good {today.getHours() < 12 ? 'morning' : today.getHours() < 18 ? 'afternoon' : 'evening'}
          , {firstName} <span className="wave">✦</span>
        </h1>
        <p>Here’s what’s happening with your store today.</p>
      </div>
      <div className="overview-controls">
        <div className="overview-date">
          <CalendarDays size={15} />
          <span>{formatDate(today, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <DateRangeSelector />
        <button className="export-button" onClick={onExport}>
          <Download size={15} />
          <span>Export report</span>
        </button>
      </div>
    </div>
  );
}
