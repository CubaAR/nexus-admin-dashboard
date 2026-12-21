import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export function ProductVisual({ product }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [product.imageUrl]);

  return product.imageUrl && !failed ? (
    <img
      className="product-thumb"
      src={product.imageUrl}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  ) : (
    <span className="product-thumb product-thumb-fallback">
      <ImageIcon size={16} />
    </span>
  );
}
