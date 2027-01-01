import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight, Heart, Minus, Plus, Star, Truck } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductMedia } from '../components/ProductMedia';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [selectedVariantId, setSelectedVariantId] = useState(product?.variants[0].id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState<'specs' | 'care' | 'shipping'>('specs');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedVariantId(product.variants[0].id);
      setQuantity(1);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <main className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="font-serif text-[34px] text-[#1F1E1C]">Object not found</h1>
        <p className="mt-3 text-[15px] text-[#6E6A63]">
          The piece you were looking for may have moved to another collection.
        </p>
        <Link
          to="/shop"
          className="mt-8 h-11 px-7 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[14px] font-medium rounded-sm inline-flex items-center transition-colors"
        >
          Return to Shop
        </Link>
      </main>
    );
  }

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const saved = isWishlisted(product.id);
  const related = getRelatedProducts(product, 3);

  return (
    <main className="pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-1.5 text-[12px] text-[#6E6A63]" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#1F1E1C] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#1F1E1C] transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1F1E1C] truncate">{product.name}</span>
        </nav>
      </div>

      {/* Contiguous Purchase Module */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-4 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery Left */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full rounded-md overflow-hidden bg-[#EFECE4] border border-[#E6E1D6]">
              <ProductMedia product={product} variant={selectedVariant} loading="eager" />
            </div>

            {/* Quiet visual note / origin caption */}
            <div className="mt-3 flex items-center justify-between text-[12px] text-[#6E6A63]">
              <span>Finish shown: {selectedVariant.name}</span>
              <span>{product.origin}</span>
            </div>
          </div>

          {/* Purchase Panel Right */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-[12px] text-[#6E6A63]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.material}</span>
              {product.stockNote && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4A5D4E] font-medium">{product.stockNote}</span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-serif text-[34px] md:text-[40px] leading-[1.12] text-[#1F1E1C]">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center justify-between gap-4 pb-5 border-b border-[#E6E1D6]">
              <span className="text-[24px] font-semibold text-[#1F1E1C] tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[13px] text-[#6E6A63] tabular-nums">
                <Star className="w-4 h-4 text-[#B08968]" fill="#B08968" />
                <span className="text-[#1F1E1C] font-medium">{product.rating.toFixed(1)}</span>
                <span>({product.reviewCount} reviews)</span>
              </span>
            </div>

            <p className="mt-5 text-[15px] text-[#6E6A63] leading-relaxed">
              {product.description}
            </p>

            {/* Variant Swatches */}
            <div className="mt-7">
              <p className="text-[13px] text-[#6E6A63]">
                Finish: <span className="text-[#1F1E1C] font-medium">{selectedVariant.name}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-sm border text-[13px] transition-colors ${
                        active
                          ? 'border-[#1F1E1C] bg-[#FFFFFF] text-[#1F1E1C] font-medium'
                          : 'border-[#E6E1D6] bg-transparent text-[#6E6A63] hover:border-[#1F1E1C]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-[#D5CEC0]"
                        style={{ backgroundColor: variant.hex }}
                      />
                      <span>{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-7 flex items-center gap-3">
              <div className="inline-flex items-center border border-[#E6E1D6] rounded-sm h-12 bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-full flex items-center justify-center text-[#1F1E1C] hover:text-[#4A5D4E]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-[14px] font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="w-10 h-full flex items-center justify-center text-[#1F1E1C] hover:text-[#4A5D4E]"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, selectedVariant.id, quantity, true)}
                className="flex-1 h-12 px-6 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[14px] font-medium rounded-sm transition-colors whitespace-nowrap"
              >
                Add to Bag — ${(product.price * quantity).toFixed(0)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from saved items' : 'Save to wishlist'}
                className={`w-12 h-12 shrink-0 border rounded-sm flex items-center justify-center transition-colors ${
                  saved
                    ? 'border-[#4A5D4E] bg-[#4A5D4E]/8 text-[#4A5D4E]'
                    : 'border-[#E6E1D6] bg-[#FFFFFF] text-[#1F1E1C] hover:border-[#1F1E1C]'
                }`}
              >
                <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[12px] text-[#6E6A63]">
              <Truck className="w-4 h-4 text-[#4A5D4E] shrink-0" />
              <span>Free shipping on orders over $150 · 30-day home trial</span>
            </div>

            {/* Accordion Details */}
            <div className="mt-8 border-t border-[#E6E1D6] divide-y divide-[#E6E1D6]">
              {/* Specifications */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'specs' ? 'care' : 'specs')}
                  className="w-full py-4 flex items-center justify-between text-left text-[14px] font-medium text-[#1F1E1C]"
                  aria-expanded={openSection === 'specs'}
                >
                  <span>Dimensions &amp; Materials</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6E6A63] transition-transform ${
                      openSection === 'specs' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'specs' && (
                  <dl className="pb-4 grid grid-cols-2 gap-y-2.5 text-[13px]">
                    <dt className="text-[#6E6A63]">Dimensions</dt>
                    <dd className="text-[#1F1E1C] tabular-nums">{product.dimensions}</dd>
                    <dt className="text-[#6E6A63]">Weight</dt>
                    <dd className="text-[#1F1E1C] tabular-nums">{product.weight}</dd>
                    <dt className="text-[#6E6A63]">Primary Material</dt>
                    <dd className="text-[#1F1E1C]">{product.material}</dd>
                    <dt className="text-[#6E6A63]">Workshop</dt>
                    <dd className="text-[#1F1E1C]">{product.origin}</dd>
                  </dl>
                )}
              </div>

              {/* Care */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'care' ? 'specs' : 'care')}
                  className="w-full py-4 flex items-center justify-between text-left text-[14px] font-medium text-[#1F1E1C]"
                  aria-expanded={openSection === 'care'}
                >
                  <span>Care Instructions</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6E6A63] transition-transform ${
                      openSection === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'care' && (
                  <ul className="pb-4 space-y-2 text-[13px] text-[#6E6A63] list-disc pl-5">
                    {product.careInstructions.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Shipping */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'shipping' ? 'specs' : 'shipping')}
                  className="w-full py-4 flex items-center justify-between text-left text-[14px] font-medium text-[#1F1E1C]"
                  aria-expanded={openSection === 'shipping'}
                >
                  <span>Shipping &amp; Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6E6A63] transition-transform ${
                      openSection === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'shipping' && (
                  <p className="pb-4 text-[13px] text-[#6E6A63] leading-relaxed">
                    Orders ship within two business days in recyclable, plastic-free protective packaging. Complimentary delivery applies on orders above $150; returns are accepted within 30 days of delivery.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Objects */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 mt-12 border-t border-[#E6E1D6]">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-serif text-[28px] md:text-[34px] text-[#1F1E1C]">
            Pairs Quietly With
          </h2>
          <Link to="/shop" className="text-[13px] font-medium text-[#4A5D4E] hover:text-[#1F1E1C]">
            View all objects
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Mobile sticky buy bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E6E1D6] px-5 py-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-serif text-[15px] text-[#1F1E1C] truncate">{product.name}</p>
          <p className="text-[13px] font-semibold text-[#6E6A63] tabular-nums">
            ${product.price.toFixed(0)} · {selectedVariant.name}
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.id, selectedVariant.id, quantity, true)}
          className="h-10 px-5 bg-[#4A5D4E] text-[#FFFFFF] text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0"
        >
          Add to Bag
        </button>
      </div>
    </main>
  );
};
