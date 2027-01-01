import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { COLLECTIONS, HERO_IMAGE } from '../data/products';
import type { CategoryName } from '../types/store';
import { ProductCatalog } from '../components/ProductCatalog';

export const HomePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryName | 'All'>('All');

  const handleCollectionClick = (category: CategoryName) => {
    setActiveCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      {/* 1. Editorial Hero Banner */}
      <section className="relative w-full min-h-[520px] md:min-h-[620px] flex items-end overflow-hidden bg-[#1F1E1C]">
        <img
          src={HERO_IMAGE}
          alt="Sunlit minimalist Nestora home office and living space featuring walnut desk, travertine lamp, and stoneware vase"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1F1E1C]/80 via-[#1F1E1C]/32 to-[#1F1E1C]/10"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pb-14 md:pb-20 pt-24">
          <div className="max-w-2xl">
            <h1 className="font-serif text-[40px] sm:text-[52px] md:text-[62px] leading-[1.06] tracking-[-0.015em] text-[#FFFFFF]">
              Spaces Shaped for Calm &amp; Focus
            </h1>
            <p className="mt-4 text-[16px] md:text-[17px] text-[#F2EFE8]/92 leading-relaxed max-w-xl">
              Architectural desk objects, warm stone lighting, and small-batch ceramics curated to bring quiet order to daily living.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalog"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="h-12 px-7 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[14px] font-medium rounded-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/desk-living"
                className="h-12 px-6 bg-[#FFFFFF]/12 hover:bg-[#FFFFFF]/22 backdrop-blur-sm border border-[#FFFFFF]/35 text-[#FFFFFF] text-[14px] font-medium rounded-sm inline-flex items-center transition-colors whitespace-nowrap"
              >
                Explore Desk &amp; Living
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Collections & Productivity Rooms */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 md:pt-24 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E6E1D6]">
          <div>
            <h2 className="font-serif text-[32px] md:text-[40px] leading-tight text-[#1F1E1C]">
              Collections &amp; Rooms
            </h2>
            <p className="mt-2 text-[15px] text-[#6E6A63] max-w-lg">
              Select a mood or workspace zone to filter the catalog below automatically.
            </p>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1F1E1C] hover:text-[#4A5D4E] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View room guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col) => {
            const isSelected = activeCategory === col.name;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => handleCollectionClick(col.name)}
                className={`group text-left flex flex-col bg-[#FFFFFF] border rounded-md overflow-hidden transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-14px_rgba(31,30,28,0.16)] ${
                  isSelected ? 'border-[#4A5D4E]' : 'border-[#E6E1D6] hover:border-[#CFC7B7]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE4]">
                  <img
                    src={col.image}
                    alt={col.name}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: col.objectPosition }}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[12px] text-[#6E6A63]">{col.itemCountLabel}</span>
                  <h3 className="mt-1 font-serif text-[21px] leading-snug text-[#1F1E1C] group-hover:text-[#4A5D4E] transition-colors">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#6E6A63] leading-relaxed">
                    {col.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Product Catalog & Quick-Shop Grid */}
      <ProductCatalog
        initialCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        sectionTitle="Shop All Objects"
        sectionSubtitle="Refine by category, natural material, or price range to compose a calmer room."
      />

      {/* 4. Quiet Studio Promises */}
      <section className="border-t border-[#E6E1D6] bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex items-start gap-4">
            <Leaf className="w-5 h-5 text-[#4A5D4E] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <h3 className="font-serif text-[19px] text-[#1F1E1C]">Honest Natural Materials</h3>
              <p className="mt-1.5 text-[14px] text-[#6E6A63] leading-relaxed">
                Unfilled Roman travertine, FSC-certified American walnut, Belgian flax linen, and lead-free mineral stoneware glazes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Truck className="w-5 h-5 text-[#4A5D4E] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <h3 className="font-serif text-[19px] text-[#1F1E1C]">Complimentary Shipping Over $150</h3>
              <p className="mt-1.5 text-[14px] text-[#6E6A63] leading-relaxed">
                Plastic-free molded pulp packaging engineered to protect stone and ceramic silhouettes in transit worldwide.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-[#4A5D4E] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <h3 className="font-serif text-[19px] text-[#1F1E1C]">30-Day Home Trial</h3>
              <p className="mt-1.5 text-[14px] text-[#6E6A63] leading-relaxed">
                Live with every piece in your own morning and evening light. Simple returns if it does not settle into your space.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
