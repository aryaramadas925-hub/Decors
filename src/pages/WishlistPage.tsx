import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductMedia } from '../components/ProductMedia';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20 min-h-[65vh]">
      <div className="pb-8 border-b border-[#E6E1D6] flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-[36px] md:text-[46px] leading-tight text-[#1F1E1C]">
            Saved Items
          </h1>
          <p className="mt-2 text-[15px] text-[#6E6A63]">
            Keep a quiet shortlist of pieces you are considering for your home or workspace.
          </p>
        </div>
        <span className="text-[13px] text-[#6E6A63] tabular-nums shrink-0">
          {savedProducts.length} saved
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-12 py-20 px-6 text-center bg-[#FFFFFF] border border-[#E6E1D6] rounded-md">
          <Heart className="w-10 h-10 text-[#B08968] mx-auto mb-4" strokeWidth={1.25} />
          <h2 className="font-serif text-[24px] text-[#1F1E1C]">Nothing saved yet</h2>
          <p className="mt-2 text-[14px] text-[#6E6A63] max-w-md mx-auto">
            Select the heart icon on any object to save it here while you plan your space.
          </p>
          <Link
            to="/shop"
            className="mt-6 h-11 px-6 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[13px] font-medium rounded-sm inline-flex items-center transition-colors"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {savedProducts.map((product) => {
            const firstVariant = product.variants[0];
            return (
              <article
                key={product.id}
                className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-md overflow-hidden flex flex-col"
              >
                <Link to={`/product/${product.slug}`} className="aspect-[4/3] bg-[#EFECE4] overflow-hidden block">
                  <ProductMedia product={product} variant={firstVariant} />
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[12px] text-[#6E6A63]">
                    {product.category} · {product.material}
                  </p>
                  <Link to={`/product/${product.slug}`} className="mt-1.5">
                    <h2 className="font-serif text-[20px] text-[#1F1E1C] hover:text-[#4A5D4E] transition-colors">
                      {product.name}
                    </h2>
                  </Link>
                  <p className="mt-1 text-[15px] font-semibold text-[#1F1E1C] tabular-nums">
                    ${product.price.toFixed(0)}
                  </p>

                  <div className="mt-auto pt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product.id, firstVariant.id, 1, true)}
                      className="flex-1 h-10 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[13px] font-medium rounded-sm transition-colors"
                    >
                      Move to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from saved items`}
                      className="w-10 h-10 border border-[#E6E1D6] hover:border-[#8E3B2E] hover:text-[#8E3B2E] text-[#6E6A63] rounded-sm flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};
