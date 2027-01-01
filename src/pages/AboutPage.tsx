import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, HERO_IMAGE } from '../data/products';

const MATERIALS_GUIDE = [
  {
    name: 'Honed Roman Travertine',
    detail: 'Quarried for natural mineral pores and gentle sandy warmth, finished matte so light settles softly without glare.',
  },
  {
    name: 'FSC American Walnut',
    detail: 'Solid hardwoods sealed only in zero-VOC hardwax oils that deepen in tone with sunlight and daily touch.',
  },
  {
    name: 'Long-Staple Belgian Linen',
    detail: 'Woven slowly from European flax and enzyme-washed for relaxed drape across sofas, chairs, and lighting shades.',
  },
  {
    name: 'Iron-Speckled Stoneware',
    detail: 'Wheel-thrown and slip-cast in small batches using mineral matte glazes free of lead and synthetic brighteners.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <main>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 md:pt-20 pb-14">
        <div className="max-w-3xl">
          <h1 className="font-serif text-[38px] sm:text-[48px] md:text-[54px] leading-[1.08] text-[#1F1E1C]">
            Fewer Objects, Better Light, Clearer Days
          </h1>
          <p className="mt-5 text-[16px] md:text-[17px] text-[#6E6A63] leading-relaxed">
            Nestora began with a simple observation: the objects resting at the edge of our vision shape how calmly we think. We design and source restrained, tactile home goods that earn their place beside both deep work and slow evenings.
          </p>
        </div>

        <div className="mt-10 aspect-[16/9] max-h-[520px] w-full rounded-md overflow-hidden bg-[#EFECE4] border border-[#E6E1D6]">
          <img
            src={HERO_IMAGE}
            alt="Nestora studio living and workspace interior"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="border-y border-[#E6E1D6] bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-[30px] md:text-[36px] text-[#1F1E1C]">
                Material Library
              </h2>
              <p className="mt-3 text-[15px] text-[#6E6A63] leading-relaxed">
                Every collection draws from four tactile materials selected to age gracefully rather than wear out.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {MATERIALS_GUIDE.map((mat) => (
                <div key={mat.name} className="pt-4 border-t border-[#E6E1D6]">
                  <h3 className="font-serif text-[21px] text-[#1F1E1C]">{mat.name}</h3>
                  <p className="mt-2 text-[14px] text-[#6E6A63] leading-relaxed">{mat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-[30px] md:text-[36px] text-[#1F1E1C]">
              Explore Our Four Disciplines
            </h2>
            <p className="mt-2 text-[15px] text-[#6E6A63]">
              Small-batch releases crafted alongside independent makers across six countries.
            </p>
          </div>
          <Link
            to="/shop"
            className="h-11 px-6 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[13px] font-medium rounded-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse All Objects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={`/shop?category=${encodeURIComponent(col.name)}`}
              className="group bg-[#FFFFFF] border border-[#E6E1D6] rounded-md overflow-hidden hover:border-[#4A5D4E] transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFECE4]">
                <img
                  src={col.image}
                  alt={col.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-[18px] text-[#1F1E1C]">{col.name}</h3>
                <p className="text-[12px] text-[#6E6A63] mt-0.5">{col.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};
