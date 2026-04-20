import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Cart() {
  const [items] = useState([
    { id: 1, name: 'Mustard Oil 500ml', price: 599, qty: 2, emoji: '🫒' },
    { id: 2, name: 'Honey 500ml', price: 899, qty: 1, emoji: '🍯' },
  ]);

  const subtotal = 599 * 2 + 899 * 1;
  const shipping = 50;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-light text-gray-900 mb-12">Shopping Cart</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {items.map((item: any) => (
                <div key={item.id} className="flex gap-4 p-6 border border-gray-200 rounded-lg hover:border-emerald-700 transition">
                  <div className="w-20 h-20 rounded-lg bg-gray-50 flex items-center justify-center text-3xl">
                    {item.emoji}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-emerald-700">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 border border-gray-300 rounded">−</button>
                    <span className="w-6 text-center">{item.qty}</span>
                    <button className="px-2 py-1 border border-gray-300 rounded">+</button>
                  </div>
                  <button className="text-red-500 hover:text-red-700 p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </motion.div>

            <Link to="/products" className="text-emerald-700 hover:underline mt-6 block">
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-stone-50/60 p-8 rounded-xl border border-gray-200/50 h-fit sticky top-28"
          >
            <h3 className="text-lg font-medium mb-6">Order Summary</h3>
            
            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span>₹{shipping}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (est.)</span>
                <span>₹{Math.round(subtotal * 0.18)}</span>
              </div>
            </div>

            <div className="flex justify-between mb-8 text-lg font-medium">
              <span>Total</span>
              <span>₹{total + Math.round(subtotal * 0.18)}</span>
            </div>

            <Link to="/checkout" className="w-full px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition text-center block mb-3">
              Checkout
            </Link>

            <button className="w-full px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Continue Shopping
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
