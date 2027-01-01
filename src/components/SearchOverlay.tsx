import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductMedia } from './ProductMedia';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((product) =>
      [product.name, product.category, product.material, product.shortDescription, ...product.tags]
        .join(' ')
        .toLowerCase()
        .includes(q)
    ).slice(0, 8);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1F1E1C]/40 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Search Nestora catalog"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full bg-[#F8F6F1] border-b border-[#E6E1D6] shadow-xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-6">
          <form onSubmit={handleSubmit} className="flex items-center gap-3 pb-4 border-b border-[#1F1E1C]/20">
            <Search className="w-5 h-5 text-[#6E6A63] shrink-0" strokeWidth={1.75} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lighting, ceramics, walnut desk objects..."
              className="flex-1 bg-transparent text-[18px] text-[#1F1E1C] placeholder:text-[#6E6A63]/70 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="p-2 text-[#6E6A63] hover:text-[#1F1E1C] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-5">
            <div className="flex items-center justify-between text-[12px] text-[#6E6A63] mb-4">
              <span>
                {query.trim()
                  ? `${results.length} matching object${results.length === 1 ? '' : 's'}`
                  : 'Popular searches'}
              </span>
              {query.trim() && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1 font-medium text-[#4A5D4E] hover:text-[#1F1E1C]"
                >
                  View all in shop <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[55vh] overflow-y-auto pr-1">
                {results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/product/${product.slug}`);
                    }}
                    className="flex items-center gap-3 p-2.5 text-left bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm hover:border-[#4A5D4E] transition-colors"
                  >
                    <div className="w-16 h-12 rounded-sm overflow-hidden bg-[#EFECE4] shrink-0">
                      <ProductMedia product={product} variant={product.variants[0]} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-[14px] text-[#1F1E1C] truncate">
                        {product.name}
                      </p>
                      <p className="text-[12px] text-[#6E6A63] tabular-nums">
                        ${product.price.toFixed(0)} · {product.material}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-[14px] text-[#6E6A63]">
                No objects found for &ldquo;{query}&rdquo;. Try searching for travertine, ceramic, brass, or linen.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
