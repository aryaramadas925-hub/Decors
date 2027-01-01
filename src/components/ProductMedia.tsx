import React, { useState } from 'react';
import type { Product, ProductVariant } from '../types/store';
import { StudioArtwork } from './StudioArtwork';

interface ProductMediaProps {
  product: Product;
  variant: ProductVariant;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  product,
  variant,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}) => {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={`${product.name} — ${variant.name}`}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (product.artwork) {
    return <StudioArtwork kind={product.artwork} variant={variant} className={className} />;
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-[#EFECE4] text-[#6E6A63] p-6 text-center ${className}`}
    >
      <span
        className="w-8 h-8 rounded-full border border-[#E6E1D6] mb-3"
        style={{ backgroundColor: variant.hex }}
      />
      <span className="font-serif text-base text-[#1F1E1C]">{product.name}</span>
      <span className="text-xs mt-1">{product.material}</span>
    </div>
  );
};
