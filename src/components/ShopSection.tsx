import { ShoppingBag, Check } from 'lucide-react';
import { SHOP_PRODUCTS } from '../data/seedData';
import type { ShopProduct } from '../types/reslay';
import { ResilientImage } from './ResilientImage';

interface ShopSectionProps {
  onAddToCart: (product: ShopProduct) => void;
  recentlyAddedId: string | null;
}

export function ShopSection({ onAddToCart, recentlyAddedId }: ShopSectionProps) {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="pb-6 border-b border-stone-200">
        <p className="text-xs font-medium tracking-widest uppercase text-[#C2185B]">
          ReSlay Marketplace · Wellness & Empowerment Essentials
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2">
          Thoughtful Tools for Your Comeback & Daily Calm.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SHOP_PRODUCTS.map((product) => {
          const added = recentlyAddedId === product.id;
          return (
            <article
              key={product.id}
              className="rounded-2xl overflow-hidden bg-white border border-stone-200 flex flex-col justify-between hover:-translate-y-0.5 transition-transform"
            >
              <div>
                <div className="aspect-square w-full overflow-hidden bg-[#F4EFE6]">
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    title={product.name}
                    accentColor={product.accentColor}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="uppercase tracking-wider">{product.category}</span>
                    <span className="font-semibold text-[#5B21B6]">{product.badge}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-stone-900 mt-2 leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-stone-500">
                    {product.details.map((d) => (
                      <li key={d}>· {d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                <span className="text-base font-bold tabular-nums text-stone-900">
                  ${product.price.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    added
                      ? 'bg-[#059669] text-white'
                      : 'bg-stone-900 text-white hover:bg-[#C2185B]'
                  }`}
                >
                  {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
                  {added ? 'Added' : 'Add to Bag'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
