import React, { useState } from 'react';

// EcommerceApp.jsx
// Single-file React + Tailwind example for a modern e-commerce frontend.
// - Uses Tailwind classes (assumes tailwind is set up in the project)
// - Default export is the main component
// - Includes: Header, ProductGrid, ProductCard, ProductModal, CartDrawer, CheckoutForm
// - Sample product data included

const SAMPLE_PRODUCTS = [
  {
    id: 'p1',
    title: 'Minimal Leather Backpack',
    price: 89.0,
    rating: 4.6,
    badges: ['New'],
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=60',
    description:
      'A minimal, durable leather backpack with padded laptop sleeve and water-resistant finish. Fits 15" laptops comfortably.'
  },
  {
    id: 'p2',
    title: 'Wireless Headphones Pro',
    price: 129.99,
    rating: 4.4,
    badges: ['Hot'],
    image:
      'https://images.unsplash.com/photo-1518444022277-5b7e06a3b6f2?auto=format&fit=crop&w=800&q=60',
    description:
      'Immersive soft-cushion headphones with active noise cancellation and 30-hour battery life.'
  },
  {
    id: 'p3',
    title: 'Ceramic Coffee Set',
    price: 39.5,
    rating: 4.8,
    badges: [],
    image:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=60',
    description:
      'Hand-crafted ceramic coffee set (4 pieces) — microwave and dishwasher safe.'
  },
  {
    id: 'p4',
    title: 'Running Shoes — SprintX',
    price: 74.99,
    rating: 4.3,
    badges: ['Sale'],
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60',
    description:
      'Lightweight running shoes with breathable mesh and responsive cushion.'
  }
];

function formatCurrency(n) {
  return `₹${n.toFixed(2)}`; // Using INR symbol — change as needed
}

function Header({ onOpenCart, cartCount, onSearch }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-extrabold text-indigo-600">ShopWave</div>
          <nav className="hidden md:flex gap-4 text-sm text-gray-600">
            <button className="hover:text-indigo-600">Home</button>
            <button className="hover:text-indigo-600">Shop</button>
            <button className="hover:text-indigo-600">About</button>
            <button className="hover:text-indigo-600">Contact</button>
          </nav>
        </div>

        <div className="flex-1 max-w-xl mx-4">
          <input
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search products, brands and categories..."
            className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:block px-3 py-2 rounded-lg border text-sm">Sign in</button>
          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 text-white"
          >
            Cart
            <span className="ml-1 text-xs bg-white text-indigo-700 rounded-full px-2 py-0.5 font-medium">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function ProductCard({ product, onOpen }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-56">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        <div className="absolute left-3 top-3 flex gap-2">
          {product.badges.map((b) => (
            <span key={b} className="bg-indigo-600 text-white text-xs px-2 py-1 rounded">{b}</span>
          ))}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{product.title}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-lg font-bold">{formatCurrency(product.price)}</div>
            <div className="text-xs text-gray-500">{product.rating} ★</div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onOpen(product)}
              className="px-3 py-2 rounded-lg border text-sm"
            >
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl max-w-4xl w-full mx-4 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-96 md:h-full">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">{product.title}</h2>
                <p className="text-indigo-600 font-semibold mt-1">{formatCurrency(product.price)}</p>
              </div>
              <button onClick={onClose} className="text-gray-500">✕</button>
            </div>
            <p className="mt-4 text-gray-700">{product.description}</p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => onAddToCart(product)}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium"
              >
                Add to cart
              </button>
              <button className="px-4 py-2 rounded-lg border">Buy now</button>
            </div>
            <div className="mt-6 text-sm text-gray-500">Free returns · 30-day warranty</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, cartItems, onUpdateQty, onRemove, onCheckout }) {
  const subtotal = cartItems.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal + shipping;

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/40" onClick={onClose} />
      <div className="w-full md:w-96 bg-white p-6 overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Your Cart</h3>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>
        <div className="mt-4">
          {cartItems.length === 0 ? (
            <div className="text-gray-500">Your cart is empty.</div>
          ) : (
            cartItems.map((it) => (
              <div key={it.id} className="flex items-center gap-3 py-3 border-b">
                <img src={it.image} alt={it.title} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-medium">{it.title}</div>
                  <div className="text-sm text-gray-500">{formatCurrency(it.price)}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => onUpdateQty(it.id, Math.max(1, it.qty - 1))} className="px-2 py-1 border rounded">−</button>
                    <div className="px-2">{it.qty}</div>
                    <button onClick={() => onUpdateQty(it.id, it.qty + 1)} className="px-2 py-1 border rounded">+</button>
                    <button onClick={() => onRemove(it.id)} className="ml-3 text-sm text-red-500">Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="flex justify-between text-sm text-gray-600"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span></div>
          <div className="flex justify-between text-lg font-bold mt-2"><span>Total</span><span>{formatCurrency(total)}</span></div>
          <div className="mt-4">
            <button onClick={onCheckout} className="w-full px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium">Proceed to checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutForm({ onBack, onPlaceOrder, defaultValues }) {
  const [form, setForm] = useState({
    name: defaultValues?.name || '',
    email: defaultValues?.email || '',
    address: defaultValues?.address || '',
    city: defaultValues?.city || '',
    pincode: defaultValues?.pincode || ''
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name) e.name = 'Name is required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.address) e.address = 'Address required';
    if (!form.city) e.city = 'City required';
    if (!form.pincode) e.pincode = 'Pincode required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    onPlaceOrder(form);
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow">
      <button onClick={onBack} className="text-gray-500 mb-4">← Back to cart</button>
      <h3 className="text-xl font-bold mb-4">Shipping details</h3>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Full name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded px-3 py-2" />
          {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border rounded px-3 py-2" />
          {errors.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
        </div>
        <div>
          <label className="text-sm font-medium">Address</label>
          <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full border rounded px-3 py-2" />
          {errors.address && <div className="text-red-500 text-sm mt-1">{errors.address}</div>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">City</label>
            <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full border rounded px-3 py-2" />
            {errors.city && <div className="text-red-500 text-sm mt-1">{errors.city}</div>}
          </div>
          <div>
            <label className="text-sm font-medium">Pincode</label>
            <input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} className="w-full border rounded px-3 py-2" />
            {errors.pincode && <div className="text-red-500 text-sm mt-1">{errors.pincode}</div>}
          </div>
        </div>
        <div className="pt-4">
          <button type="submit" className="px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium">Place order</button>
        </div>
      </form>
    </div>
  );
}

export default function EcommerceApp() {
  const [products] = useState(SAMPLE_PRODUCTS);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('shop'); // 'shop' | 'checkout' | 'confirmation'
  const [orderInfo, setOrderInfo] = useState(null);

  function handleSearch(q) {
    setQuery(q);
  }

  function filteredProducts() {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }

  function openProduct(p) {
    setSelected(p);
  }

  function addToCart(product) {
    setCart((c) => {
      const found = c.find((it) => it.id === product.id);
      if (found) return c.map((it) => (it.id === product.id ? { ...it, qty: it.qty + 1 } : it));
      return [...c, { ...product, qty: 1 }];
    });
    setSelected(null);
    setCartOpen(true);
  }

  function updateQty(id, qty) {
    setCart((c) => c.map((it) => (it.id === id ? { ...it, qty } : it)));
  }

  function removeItem(id) {
    setCart((c) => c.filter((it) => it.id !== id));
  }

  function checkout() {
    setView('checkout');
    setCartOpen(false);
  }

  function placeOrder(details) {
    // In a real app you'd call an API here. We'll simulate an order being placed.
    const order = {
      id: `ORD-${Math.floor(Math.random() * 900000 + 100000)}`,
      items: cart,
      total: cart.reduce((s, it) => s + it.price * it.qty, 0),
      details
    };
    setOrderInfo(order);
    setCart([]);
    setView('confirmation');
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onOpenCart={() => setCartOpen(true)} cartCount={cart.reduce((s, it) => s + it.qty, 0)} onSearch={handleSearch} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {view === 'shop' && (
          <>
            <section className="mb-8">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Featured products</h1>
                <div className="text-sm text-gray-500">{filteredProducts().length} results</div>
              </div>
            </section>

            <section>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts().map((p) => (
                  <ProductCard key={p.id} product={p} onOpen={openProduct} />
                ))}
              </div>
            </section>
          </>
        )}

        {view === 'checkout' && (
          <div className="mt-6">
            <CheckoutForm onBack={() => setView('shop')} onPlaceOrder={placeOrder} defaultValues={{}} />
          </div>
        )}

        {view === 'confirmation' && (
          <div className="mt-6 p-6 bg-white rounded-xl shadow">
            <h2 className="text-2xl font-bold">Thank you — your order is placed!</h2>
            <p className="mt-2 text-gray-600">Order ID: <span className="font-medium">{orderInfo?.id}</span></p>
            <p className="mt-4">We've emailed a receipt to {orderInfo?.details?.email || 'your email'}.</p>
            <div className="mt-4">
              <button onClick={() => setView('shop')} className="px-4 py-2 rounded-lg bg-indigo-600 text-white">Continue shopping</button>
            </div>
          </div>
        )}
      </main>

      <ProductModal product={selected} onClose={() => setSelected(null)} onAddToCart={addToCart} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={checkout}
      />

      <footer className="mt-16 py-8 bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">© {new Date().getFullYear()} ShopWave — built with ❤️</div>
      </footer>
    </div>
  );
}
