import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/products';

export const CollectionsPage: React.FC = () => {
  return (
    <main>
      <section className="border-b border-[#E6E1D6] bg-[#EFECE4]/55">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
          <h1 className="font-serif text-[38px] md:text-[50px] leading-tight text-[#1F1E1C]">
            Curated Collections
          </h1>
          <p className="mt-3 text-[16px] text-[#6E6A63] max-w-2xl leading-relaxed">
            Four quiet families of objects designed to work together across open-plan living rooms and focused home studies.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20 space-y-20">
        {COLLECTIONS.map((collection, idx) => {
          const items = PRODUCTS.filter((p) => p.category === collection.name);
          const isReversed = idx % 2 === 1;

          return (
            <section
              key={collection.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch pb-16 border-b border-[#E6E1D6] last:border-b-0 last:pb-0"
            >
              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/3] lg:h-full w-full rounded-md overflow-hidden bg-[#EFECE4] border border-[#E6E1D6]">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 flex flex-col justify-center ${isReversed ? 'lg:order-1' : ''}`}>
                <span className="text-[12px] text-[#6E6A63]">
                  0{idx + 1}. {collection.itemCountLabel}
                </span>
                <h2 className="mt-2 font-serif text-[32px] md:text-[38px] leading-tight text-[#1F1E1C]">
                  {collection.name}
                </h2>
                <p className="mt-4 text-[15px] text-[#6E6A63] leading-relaxed max-w-lg">
                  {collection.description}
                </p>

                <ul className="mt-6 divide-y divide-[#E6E1D6] border-y border-[#E6E1D6]">
                  {items.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/product/${item.slug}`}
                        className="py-3 flex items-center justify-between gap-4 text-[14px] hover:text-[#4A5D4E] transition-colors"
                      >
                        <span className="font-serif text-[16px] text-[#1F1E1C]">{item.name}</span>
                        <span className="text-[#6E6A63] tabular-nums shrink-0">${item.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    to={`/shop?category=${encodeURIComponent(collection.name)}`}
                    className="h-11 px-6 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[13px] font-medium rounded-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>Shop {collection.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};
