import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Plus, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#E6E1D6] rounded-md overflow-hidden transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#CFC7B7] hover:shadow-[0_10px_28px_-14px_rgba(31,30,28,0.16)]">
      {/* Media frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4]">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
          aria-label={`View ${product.name}`}
        >
          <ProductMedia
            product={product}
            variant={selectedVariant}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Quiet wishlist action */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
            saved
              ? 'bg-[#FFFFFF] border-[#4A5D4E] text-[#4A5D4E]'
              : 'bg-[#FFFFFF]/90 border-[#E6E1D6] text-[#1F1E1C] hover:bg-[#FFFFFF]'
          }`}
        >
          <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.75} />
        </button>

        {/* Quick actions bar visible on hover or focus-within */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 md:opacity-0 md:translate-y-1.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0 transition-[opacity,transform] duration-200">
          <button
            type="button"
            onClick={() => addToCart(product.id, selectedVariant.id, 1, false)}
            className="flex-1 h-9 px-3 bg-[#1F1E1C]/92 hover:bg-[#4A5D4E] text-[#FFFFFF] text-[12px] font-medium rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="h-9 px-3 bg-[#FFFFFF]/95 hover:bg-[#FFFFFF] text-[#1F1E1C] border border-[#E6E1D6] text-[12px] font-medium rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span className="hidden sm:inline">Quick View</span>
          </button>
        </div>
      </div>

      {/* Product copy & metadata */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#6E6A63]">
          <span className="truncate">
            {product.category} <span aria-hidden="true">·</span> {product.material}
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#1F1E1C]">
            <Star className="w-3 h-3 text-[#B08968]" fill="#B08968" strokeWidth={1.5} />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="mt-2 group/title">
          <h3 className="font-serif text-[19px] leading-snug text-[#1F1E1C] group-hover/title:text-[#4A5D4E] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-[13px] text-[#6E6A63] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#EFECE4]">
          <div className="flex items-center gap-2">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  title={variant.name}
                  aria-label={`Select ${variant.name} finish`}
                  aria-pressed={active}
                  className={`w-5 h-5 rounded-full transition-transform ${
                    active
                      ? 'ring-1 ring-[#1F1E1C] ring-offset-2 ring-offset-[#FFFFFF] scale-105'
                      : 'border border-[#D5CEC0] hover:scale-105'
                  }`}
                  style={{ backgroundColor: variant.hex }}
                />
              );
            })}
            <span className="text-[11px] text-[#6E6A63] ml-1 hidden sm:inline truncate max-w-[90px]">
              {selectedVariant.name}
            </span>
          </div>

          <span className="text-[15px] font-semibold text-[#1F1E1C] tabular-nums shrink-0">
            ${product.price.toFixed(0)}
          </span>
        </div>
      </div>
    </article>
  );
};
