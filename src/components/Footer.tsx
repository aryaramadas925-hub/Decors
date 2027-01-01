import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!validEmail) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#EFECE4] border-t border-[#E6E1D6] text-[#1F1E1C]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand story */}
          <div className="md:col-span-4">
            <Link to="/" className="font-serif text-[28px] leading-none tracking-[-0.02em] text-[#1F1E1C]">
              Nestora
            </Link>
            <p className="mt-4 text-[14px] text-[#6E6A63] leading-relaxed max-w-sm">
              Calm architectural objects for homes and working desks. We partner with small-batch workshops in Europe, Japan, and the Pacific Northwest to craft pieces built to endure quiet daily use.
            </p>
          </div>

          {/* Navigation columns */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-[12px] font-semibold tracking-wide text-[#1F1E1C]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6E6A63]">
              <li><Link to="/shop" className="hover:text-[#1F1E1C] transition-colors">Shop All</Link></li>
              <li><Link to="/collections" className="hover:text-[#1F1E1C] transition-colors">Collections</Link></li>
              <li><Link to="/desk-living" className="hover:text-[#1F1E1C] transition-colors">Desk &amp; Living</Link></li>
              <li><Link to="/wishlist" className="hover:text-[#1F1E1C] transition-colors">Saved Items</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-[12px] font-semibold tracking-wide text-[#1F1E1C]">
              Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6E6A63]">
              <li><Link to="/about" className="hover:text-[#1F1E1C] transition-colors">Our Story</Link></li>
              <li><Link to="/shop?category=Ambient%20Lighting" className="hover:text-[#1F1E1C] transition-colors">Lighting Guide</Link></li>
              <li><Link to="/shop?category=Artisan%20Ceramics" className="hover:text-[#1F1E1C] transition-colors">Material Care</Link></li>
              <li><a href="mailto:hello@nestorahome.studio" className="hover:text-[#1F1E1C] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[12px] font-semibold tracking-wide text-[#1F1E1C]">
              Studio Notes
            </h3>
            <p className="mt-4 text-[14px] text-[#6E6A63] leading-relaxed">
              Occasional letters on new ceramic runs, natural materials, and quieter workspaces. Use <span className="text-[#1F1E1C] font-medium">NESTORA10</span> for 10% off your first order.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 text-[13px] text-[#4A5D4E] font-medium py-2.5">
                <Check className="w-4 h-4 shrink-0" />
                <span>You are on the list. Welcome to Nestora.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-4">
                <div className="flex items-stretch gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@example.com"
                    className="flex-1 min-w-0 h-10 px-3.5 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] placeholder:text-[#6E6A63]/75 focus:outline-none focus:border-[#4A5D4E]"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 bg-[#1F1E1C] hover:bg-[#4A5D4E] text-[#FFFFFF] text-[13px] font-medium rounded-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {error && <p className="mt-2 text-[12px] text-[#8E3B2E]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#DCD5C7] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#6E6A63]">
          <p>&copy; {new Date().getFullYear()} Nestora Home Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#1F1E1C] transition-colors">
              Instagram
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#1F1E1C] transition-colors">
              Pinterest
            </a>
            <a href="https://journal.nestora.example" target="_blank" rel="noreferrer" className="hover:text-[#1F1E1C] transition-colors">
              Journal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
