import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Minus, Plus, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductMedia } from './ProductMedia';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, openQuickView, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantId(quickViewProduct.variants[0].id);
      setQuantity(1);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') openQuickView(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, openQuickView]);

  if (!quickViewProduct) return null;

  const variant =
    quickViewProduct.variants.find((v) => v.id === selectedVariantId) ??
    quickViewProduct.variants[0];
  const saved = isWishlisted(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F1E1C]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view for ${quickViewProduct.name}`}
      onClick={() => openQuickView(null)}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8F6F1] border border-[#E6E1D6] rounded-md overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 animate-slide-up max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => openQuickView(null)}
          aria-label="Close quick view"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#FFFFFF]/90 border border-[#E6E1D6] flex items-center justify-center text-[#1F1E1C] hover:bg-[#FFFFFF] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Media column */}
        <div className="aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#EFECE4] overflow-hidden">
          <ProductMedia product={quickViewProduct} variant={variant} loading="eager" />
        </div>

        {/* Details column */}
        <div className="p-6 sm:p-8 flex flex-col bg-[#FFFFFF]">
          <div className="flex items-center gap-2 text-[12px] text-[#6E6A63]">
            <span>{quickViewProduct.category}</span>
            <span aria-hidden="true">·</span>
            <span>{quickViewProduct.material}</span>
          </div>

          <h2 className="mt-2 font-serif text-[28px] leading-tight text-[#1F1E1C]">
            {quickViewProduct.name}
          </h2>

          <div className="mt-3 flex items-center justify-between gap-4 pb-4 border-b border-[#EFECE4]">
            <span className="text-[20px] font-semibold text-[#1F1E1C] tabular-nums">
              ${quickViewProduct.price.toFixed(2)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-[#6E6A63] tabular-nums">
              <Star className="w-3.5 h-3.5 text-[#B08968]" fill="#B08968" />
              <span className="text-[#1F1E1C] font-medium">{quickViewProduct.rating.toFixed(1)}</span>
              <span>({quickViewProduct.reviewCount})</span>
            </span>
          </div>

          <p className="mt-4 text-[14px] text-[#6E6A63] leading-relaxed">
            {quickViewProduct.description}
          </p>

          {/* Finish selector */}
          <div className="mt-5">
            <div className="text-[12px] text-[#6E6A63]">
              Finish: <span className="text-[#1F1E1C] font-medium">{variant.name}</span>
            </div>
            <div className="mt-2.5 flex items-center gap-2.5">
              {quickViewProduct.variants.map((v) => {
                const active = v.id === variant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    aria-label={`Select ${v.name}`}
                    aria-pressed={active}
                    className={`w-7 h-7 rounded-full transition-transform ${
                      active
                        ? 'ring-1 ring-[#1F1E1C] ring-offset-2 ring-offset-[#FFFFFF]'
                        : 'border border-[#D5CEC0] hover:scale-105'
                    }`}
                    style={{ backgroundColor: v.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Quantity + CTAs */}
          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex items-center border border-[#E6E1D6] rounded-sm h-11 bg-[#F8F6F1]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-full flex items-center justify-center text-[#1F1E1C] hover:text-[#4A5D4E]"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-[14px] font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="w-9 h-full flex items-center justify-center text-[#1F1E1C] hover:text-[#4A5D4E]"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct.id, variant.id, quantity, true);
                openQuickView(null);
              }}
              className="flex-1 h-11 px-5 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[14px] font-medium rounded-sm transition-colors whitespace-nowrap"
            >
              Add to Bag — ${(quickViewProduct.price * quantity).toFixed(0)}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(quickViewProduct.id)}
              aria-label={saved ? 'Remove from saved items' : 'Save to wishlist'}
              className={`w-11 h-11 shrink-0 border rounded-sm flex items-center justify-center transition-colors ${
                saved
                  ? 'border-[#4A5D4E] bg-[#4A5D4E]/8 text-[#4A5D4E]'
                  : 'border-[#E6E1D6] text-[#1F1E1C] hover:border-[#1F1E1C]'
              }`}
            >
              <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-[#EFECE4] text-[12px] text-[#6E6A63]">
            <span>{quickViewProduct.dimensions}</span>
            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={() => openQuickView(null)}
              className="inline-flex items-center gap-1 font-medium text-[#1F1E1C] hover:text-[#4A5D4E] transition-colors whitespace-nowrap"
            >
              <span>Full Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
