import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OverviewEmptyState() {
  return (
    <section className="management-empty dashboard-card p-5!" aria-label="Empty workspace">
      <ShoppingCart size={25} />
      <strong>Your workspace has no orders yet</strong>
      <span>
        Add products, register customers, and create your first order to populate live KPIs, revenue
        trends, and activity feeds.
      </span>
      <div className="orders-toolbar-actions">
        <Link className="orders-clear-button" to="/products">
          Add products
        </Link>
        <Link className="orders-clear-button" to="/customers">
          Add customers
        </Link>
        <Link className="orders-export-button" to="/orders">
          Create order
        </Link>
      </div>
    </section>
  );
}
