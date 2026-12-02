import { useState } from 'react';
import {
  X,
  Search,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  User,
} from 'lucide-react';
import type {
  CartItem,
  JobListing,
  NavSection,
  OrderRecord,
  Story,
  TrainingSession,
  UserAccount,
  UserRole,
} from '../types/reslay';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  stories: Story[];
  jobs: JobListing[];
  trainings: TrainingSession[];
  onNavigate: (sec: NavSection) => void;
}

export function SearchModal({
  open,
  onClose,
  stories,
  jobs,
  trainings,
  onNavigate,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const storyHits = q
    ? stories.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.country.toLowerCase().includes(q)
      )
    : stories.slice(0, 3);
  const jobHits = q
    ? jobs.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.companyName.toLowerCase().includes(q)
      )
    : jobs.slice(0, 2);
  const trainingHits = q
    ? trainings.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.topic.toLowerCase().includes(q)
      )
    : trainings.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-20 p-4" role="dialog" aria-modal="true">
      <div className="bg-[#FBF8F3] rounded-2xl max-w-2xl w-full p-6 border border-stone-200 shadow-2xl space-y-4">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-3">
          <Search className="w-5 h-5 text-stone-500" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Her Stories, Career Comeback roles, or Free Learning workshops..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C2185B] mb-2">
              Her Stories
            </p>
            {storyHits.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onNavigate('stories');
                  onClose();
                }}
                className="w-full text-left p-2.5 rounded-lg hover:bg-white transition-colors"
              >
                <p className="font-medium text-stone-900">{s.title}</p>
                <p className="text-xs text-stone-500">
                  {s.authorName} · {s.country} · {s.category}
                </p>
              </button>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5B21B6] mb-2">
              Career Comeback
            </p>
            {jobHits.map((j) => (
              <button
                key={j.id}
                type="button"
                onClick={() => {
                  onNavigate('careers');
                  onClose();
                }}
                className="w-full text-left p-2.5 rounded-lg hover:bg-white transition-colors"
              >
                <p className="font-medium text-stone-900">{j.title}</p>
                <p className="text-xs text-stone-500">
                  {j.companyName} · {j.location}
                </p>
              </button>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] mb-2">
              Free Learning Hub
            </p>
            {trainingHits.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onNavigate('learning');
                  onClose();
                }}
                className="w-full text-left p-2.5 rounded-lg hover:bg-white transition-colors"
              >
                <p className="font-medium text-stone-900">{t.title}</p>
                <p className="text-xs text-stone-500">
                  {t.trainerName} · {t.date}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceOrder: (payload: {
    customerName: string;
    customerEmail: string;
    shippingAddress: string;
  }) => Promise<OrderRecord>;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderDone, setOrderDone] = useState<OrderRecord | null>(null);
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    shippingAddress: '',
  });

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    const order = await onPlaceOrder(form);
    setOrderDone(order);
    setCheckoutOpen(false);
    setForm({ customerName: '', customerEmail: '', shippingAddress: '' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" role="dialog" aria-modal="true">
      <div className="bg-[#FBF8F3] w-full max-w-md h-full flex flex-col border-l border-stone-200 shadow-2xl">
        <div className="p-5 border-b border-stone-200 flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-stone-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C2185B]" />
            Your ReSlay Bag
          </h3>
          <button
            type="button"
            onClick={() => {
              setOrderDone(null);
              onClose();
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderDone ? (
            <div className="p-5 rounded-xl bg-white border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 text-[#059669]">
                <CheckCircle2 className="w-5 h-5" />
                <p className="font-serif text-lg font-semibold">Order {orderDone.id} Confirmed</p>
              </div>
              <p className="text-xs text-stone-600">
                Receipt sent to {orderDone.customerEmail}. Total paid:{' '}
                <strong className="tabular-nums">${orderDone.total.toFixed(2)}</strong>
              </p>
            </div>
          ) : items.length === 0 ? (
            <p className="text-sm text-stone-500 text-center py-12">
              Your bag is currently empty.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="p-4 rounded-xl bg-white border border-stone-200 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-serif text-sm font-semibold text-stone-900 truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-stone-500 tabular-nums mt-0.5">
                    ${item.product.price.toFixed(2)} each
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.product.id, -1)}
                    className="w-7 h-7 rounded-md border border-stone-300 flex items-center justify-center"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center text-xs font-semibold tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.product.id, 1)}
                    className="w-7 h-7 rounded-md border border-stone-300 flex items-center justify-center"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.product.id)}
                    className="p-1.5 text-stone-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}

          {checkoutOpen && items.length > 0 && (
            <form onSubmit={handleCheckout} className="p-4 rounded-xl bg-white border border-stone-200 space-y-3">
              <h4 className="font-serif text-base font-semibold">Shipping Details</h4>
              <input
                required
                placeholder="Full Name *"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email *"
                value={form.customerEmail}
                onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
              <input
                required
                placeholder="Delivery Address *"
                value={form.shippingAddress}
                onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[#059669] text-white"
              >
                Place Order (${subtotal.toFixed(2)})
              </button>
            </form>
          )}
        </div>

        {items.length > 0 && !orderDone && (
          <div className="p-5 border-t border-stone-200 bg-white space-y-3">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Subtotal</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            {!checkoutOpen && (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3 rounded-lg text-sm font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D]"
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface JoinCommunityModalProps {
  open: boolean;
  onClose: () => void;
  onJoin: (payload: {
    name: string;
    email: string;
    country: string;
    interests: string[];
  }) => Promise<void>;
}

export function JoinCommunityModal({ open, onClose, onJoin }: JoinCommunityModalProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    country: '',
    interests: ['Her Stories', 'Career Comeback'],
  });
  if (!open) return null;

  const toggleInterest = (topic: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(topic)
        ? prev.interests.filter((i) => i !== topic)
        : [...prev.interests, topic],
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await onJoin(form);
          onClose();
        }}
        className="bg-[#FBF8F3] rounded-2xl max-w-md w-full p-6 sm:p-8 border border-stone-200 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl font-semibold text-stone-900">
            Join the ReSlay Life Community
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-stone-600">
          Receive monthly invitations to free Learning Hub workshops, Live Sessions, and inspiring stories.
        </p>
        <input
          required
          placeholder="Your Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-white text-sm"
        />
        <input
          required
          type="email"
          placeholder="Email Address *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-white text-sm"
        />
        <input
          placeholder="Country (Optional)"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
          className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-white text-sm"
        />
        <div className="flex flex-wrap gap-2">
          {[
            'Her Stories',
            'Career Comeback',
            'Free Learning Hub',
            'Live Sessions',
            'Her Peace Wellness',
          ].map((topic) => {
            const active = form.interests.includes(topic);
            return (
              <button
                key={topic}
                type="button"
                onClick={() => toggleInterest(topic)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  active
                    ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                    : 'bg-white border-stone-300 text-stone-700'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[#C2185B] text-white"
        >
          Join Our Community
        </button>
      </form>
    </div>
  );
}

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  onSignIn: (account: UserAccount) => void;
}

export function SignInModal({ open, onClose, onSignIn }: SignInModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('member');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSignIn({
            id: `user-${Date.now()}`,
            name: role === 'editor' && !name ? 'Mamata Pinapaty' : name || 'Community Member',
            email: email || 'member@reslaylife.org',
            role,
          });
          onClose();
        }}
        className="bg-[#FBF8F3] rounded-2xl max-w-md w-full p-6 sm:p-8 border border-stone-200 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl font-semibold text-stone-900 flex items-center gap-2">
            <User className="w-5 h-5 text-[#5B21B6]" />
            Sign In to ReSlay Life
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Display Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={role === 'editor' ? 'Mamata Pinapaty' : 'Your name'}
            className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-white text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Email Address *</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-white text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Role Access</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-white text-sm"
          >
            <option value="member">Community Member</option>
            <option value="contributor">Story Contributor</option>
            <option value="employer">Employer Partner</option>
            <option value="editor">Founder (Mamata Pinapaty)</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg text-sm font-semibold bg-stone-900 text-white hover:bg-[#5B21B6]"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
