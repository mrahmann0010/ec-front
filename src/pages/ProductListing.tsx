import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function ProductListing() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState('popularity');

  const products = [
    { id: 1, name: t('products.mustard.name'), desc: t('products.mustard.desc'), price: '₹599', emoji: '🫒', rating: 4.8 },
    { id: 2, name: t('products.honey.name'), desc: t('products.honey.desc'), price: '₹899', emoji: '🍯', rating: 4.9 },
    { id: 3, name: t('products.spice.name'), desc: t('products.spice.desc'), price: '₹449', emoji: '🌶️', rating: 4.7 },
    { id: 4, name: 'Ghee (Pure)', desc: 'A2 Desi Ghee', price: '₹1299', emoji: '🧈', rating: 4.8 },
    { id: 5, name: 'Raw Almonds', desc: 'Organic & Chemical Free', price: '₹799', emoji: '🌰', rating: 4.6 },
    { id: 6, name: 'Chia Seeds', desc: 'Super Nutrient Dense', price: '₹599', emoji: '⚫', rating: 4.7 },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumbs */}
        <div className="mb-8 text-sm text-gray-600">
          <span>Home / Products</span>
        </div>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-3">Our Products</h1>
          <p className="text-gray-600">Browse our complete collection of organic products</p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-stone-50/60 p-6 rounded-xl border border-gray-200/50"
            >
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-4 h-4" />
                <h3 className="font-medium">Filters</h3>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3">Price Range</h4>
                <input type="range" min="0" max="2000" className="w-full" />
                <p className="text-xs text-gray-600 mt-2">₹0 - ₹2000</p>
              </div>

              {/* Type Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3">Product Type</h4>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" />
                    <span>Oils</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" />
                    <span>Honey</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" />
                    <span>Spices</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" />
                    <span>Ghee</span>
                  </label>
                </div>
              </div>

              {/* Certification */}
              <div>
                <h4 className="text-sm font-medium mb-3">Certification</h4>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input type="checkbox" />
                  <span>Certified Organic</span>
                </label>
              </div>
            </motion.div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-4">
            {/* Sort Options */}
            <div className="mb-8 flex items-center justify-between">
              <p className="text-sm text-gray-600">{products.length} products</p>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm appearance-none bg-white cursor-pointer"
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to={`/product/${product.id}`} className="block group">
                    <div className="bg-white rounded-xl overflow-hidden border border-gray-200/50 hover:border-gray-300/50 transition-all">
                      <div className="relative w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center overflow-hidden">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="text-6xl"
                        >
                          {product.emoji}
                        </motion.div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-base font-medium text-gray-900 mb-2">{product.name}</h3>
                        <p className="text-xs text-gray-600 mb-4">{product.desc}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-lg font-light text-gray-900">{product.price}</p>
                            <p className="text-xs text-emerald-700">★ {product.rating}</p>
                          </div>
                          <button className="p-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800">+</button>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex items-center justify-center gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">←</button>
              <button className="px-4 py-2 bg-emerald-700 text-white rounded-lg">1</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">→</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
