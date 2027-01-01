import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_IMAGE, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const DeskLivingPage: React.FC = () => {
  const [zone, setZone] = useState<'Desk' | 'Living' | 'All'>('All');

  const items = PRODUCTS.filter((p) => {
    if (zone === 'All') return true;
    return p.room === zone || p.room === 'Both';
  });

  return (
    <main>
      {/* Split Editorial Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 md:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#FFFFFF] border border-[#E6E1D6] rounded-md overflow-hidden">
          <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center">
            <span className="text-[12px] text-[#6E6A63]">Room Pairing Guide</span>
            <h1 className="mt-2 font-serif text-[36px] md:text-[46px] leading-[1.08] text-[#1F1E1C]">
              Desk &amp; Living in One Calm Register
            </h1>
            <p className="mt-4 text-[15px] text-[#6E6A63] leading-relaxed">
              When work happens beside daily life, office tools should look as composed as ceramics on a shelf. Every Nestora piece shares the same restrained material grammar so your desk transitions effortlessly into evening calm.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {(['All', 'Desk', 'Living'] as const).map((tab) => {
                const active = zone === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setZone(tab)}
                    className={`h-10 px-4 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#4A5D4E] text-[#FFFFFF]'
                        : 'border border-[#E6E1D6] text-[#6E6A63] hover:text-[#1F1E1C] hover:border-[#1F1E1C]'
                    }`}
                  >
                    {tab === 'All' ? 'Both Spaces' : `${tab} Essentials`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto bg-[#EFECE4]">
            <img
              src={HERO_IMAGE}
              alt="Connected walnut desk and calm living room interior"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Filtered Desk & Living Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#E6E1D6]">
          <h2 className="font-serif text-[28px] md:text-[34px] text-[#1F1E1C]">
            {zone === 'All'
              ? 'All Desk & Living Objects'
              : zone === 'Desk'
              ? 'Objects for Focused Work'
              : 'Objects for Restful Living'}
          </h2>
          <span className="text-[13px] text-[#6E6A63] tabular-nums">{items.length} objects</span>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-[#E6E1D6] text-center">
          <p className="text-[14px] text-[#6E6A63]">
            Looking to filter by specific material or price range?
          </p>
          <Link
            to="/shop"
            className="mt-3 inline-block text-[14px] font-medium text-[#4A5D4E] underline underline-offset-4 hover:text-[#1F1E1C]"
          >
            Open the full filterable catalog
          </Link>
        </div>
      </section>
    </main>
  );
};
