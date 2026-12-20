import { ArrowUpRight, Package } from 'lucide-react';
import { compactCurrency, integerFormat } from '../../../shared/utils/formatters';

export function TopProducts({ products, className = '' }) {
  const maxUnits = Math.max(...products.map((product) => product.units), 1);
  return (
    <section
      className={`dashboard-card products-card ${className}`.trim()}
      aria-labelledby="products-title"
    >
      <div className="card-heading">
        <div>
          <h2 id="products-title">Top products</h2>
          <p>Your best sellers in the selected range</p>
        </div>
        <span className="subtle-icon" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      </div>
      {products.length ? (
        <ol className="product-list">
          {products.map((product, index) => (
            <li key={product.name}>
              <span className={`product-rank ${index === 0 ? 'rank-first' : ''}`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="product-thumb">
                <Package size={17} />
              </span>
              <div className="product-info">
                <div className="product-name-row">
                  <strong>{product.name}</strong>
                  <span>{compactCurrency.format(product.revenue)}</span>
                </div>
                <div className="product-meta">
                  <span>{product.category}</span>
                  <span>{integerFormat.format(product.units)} sold</span>
                </div>
                <div
                  className="product-progress"
                  role="progressbar"
                  aria-label={`${product.name} units sold compared to top product`}
                  aria-valuemin={0}
                  aria-valuemax={maxUnits}
                  aria-valuenow={product.units}
                >
                  <i style={{ width: `${(product.units / maxUnits) * 100}%` }} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="chart-empty">No product sales recorded for this range.</div>
      )}
    </section>
  );
}
