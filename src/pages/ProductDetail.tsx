import { motion } from 'framer-motion';
import { Star, Share2, Heart } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('500ml');

  const products: Record<string, any> = {
    '1': { name: 'Cold-Pressed Mustard Oil', price: '₹599', emoji: '🫒', rating: 4.8 },
    '2': { name: 'Wildflower Honey', price: '₹899', emoji: '🍯', rating: 4.9 },
    '3': { name: 'Heritage Spice Blend', price: '₹449', emoji: '🌶️', rating: 4.7 },
  };

  const product = products[id || '1'] || products['1'];

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Breadcrumbs */}
        <div className="mb-8 text-sm text-gray-600">
          <Link to="/" className="hover:text-emerald-700">Home</Link> / <Link to="/products" className="hover:text-emerald-700">Products</Link> / <span>{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200/50 flex items-center justify-center overflow-hidden">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="text-8xl"
              >
                {product.emoji}
              </motion.div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((_, i) => (
                <div key={i} className="aspect-square rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center cursor-pointer hover:border-emerald-700">
                  <span className="text-2xl">{product.emoji}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-light text-gray-900 mb-2">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-emerald-700 text-emerald-700" />
                ))}
              </div>
              <span className="text-sm text-gray-600">{product.rating} (248 reviews)</span>
            </div>

            {/* Price */}
            <p className="text-4xl font-light text-gray-900 mb-8">{product.price}</p>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-8 font-light">
              Premium quality, farm-sourced product with no additives or preservatives. Perfect for daily use and brings authentic farm freshness to your home.
            </p>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="text-sm font-medium mb-3">Select Size</h3>
              <div className="flex gap-3">
                {['250ml', '500ml', '1L'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-2 rounded-lg border transition ${
                      selectedSize === size
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'border-gray-300 text-gray-700 hover:border-emerald-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="text-sm font-medium mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 border border-gray-300 rounded-lg">−</button>
                <span className="w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 border border-gray-300 rounded-lg">+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <button className="flex-1 px-6 py-4 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition">
                Add to Cart
              </button>
              <button className="px-6 py-4 border border-gray-300 rounded-lg hover:border-emerald-700 transition">
                <Heart className="w-5 h-5" />
              </button>
              <button className="px-6 py-4 border border-gray-300 rounded-lg hover:border-emerald-700 transition">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Info Sections */}
            <div className="space-y-4 border-t border-gray-200 pt-8">
              <div>
                <h4 className="font-medium mb-2">Ingredients</h4>
                <p className="text-sm text-gray-600">100% Pure & Natural, No Preservatives</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Certification</h4>
                <p className="text-sm text-gray-600">✓ Certified Organic ✓ Lab Tested</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Delivery</h4>
                <p className="text-sm text-gray-600">Free shipping on orders above ₹500</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-3xl font-light text-gray-900 mb-8">Related Products</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {['🫒', '🍯', '🌶️', '🧈'].map((emoji, i) => (
              <Link key={i} to={`/product/${i + 1}`} className="group">
                <div className="bg-white rounded-xl border border-gray-200/50 overflow-hidden hover:border-emerald-700 transition">
                  <div className="aspect-square bg-gray-50 flex items-center justify-center text-5xl">{emoji}</div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium mb-1">Related Product</h3>
                    <p className="text-sm text-emerald-700">₹599</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
