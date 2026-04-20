import { motion } from 'framer-motion';
import { Search as SearchIcon } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);

  const results = [
    { id: 1, name: 'Cold-Pressed Mustard Oil', emoji: '🫒', price: '₹599' },
    { id: 2, name: 'Wildflower Honey', emoji: '🍯', price: '₹899' },
    { id: 3, name: 'Heritage Spice Blend', emoji: '🌶️', price: '₹449' },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:border-emerald-700 focus:outline-none text-lg"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['organic', 'honey', 'oil', 'spices'].map((tag) => (
              <button key={tag} className="px-3 py-1 bg-stone-50 border border-gray-200 rounded-full text-sm hover:border-emerald-700 transition">
                {tag}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <p className="text-gray-600 text-sm">{results.length} results found</p>

          {results.map((result, idx) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link to={`/product/${result.id}`} className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-emerald-700 transition group">
                <div className="w-20 h-20 rounded-lg bg-gray-50 flex items-center justify-center text-3xl flex-shrink-0">
                  {result.emoji}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 group-hover:text-emerald-700 transition">{result.name}</h3>
                  <p className="text-emerald-700 font-medium">{result.price}</p>
                </div>
                <button className="px-4 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition h-fit">
                  +
                </button>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
