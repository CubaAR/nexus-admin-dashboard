export function ManagementHeader({ title, subtitle }) {
  return (
    <header className="orders-page-heading">
      <div>
        <div className="page-eyebrow">
          YOUR WORKSPACE <span className="eyebrow-dot">•</span> MANAGEMENT
        </div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <span className="orders-live-label">
        <i />
        Supabase database
      </span>
    </header>
  );
}
