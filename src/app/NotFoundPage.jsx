import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="placeholder-panel" aria-labelledby="not-found-heading">
      <div className="placeholder-orbit" aria-hidden="true">
        <SearchX size={24} />
      </div>
      <h1 id="not-found-heading">404 — Page not found</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <Link className="orders-export-button" to="/overview">
        Back to Overview
      </Link>
    </section>
  );
}
