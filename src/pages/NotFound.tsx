import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white pt-20 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.h1
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-7xl font-light text-emerald-700 mb-4"
        >
          404
        </motion.h1>

        <h2 className="text-3xl font-light text-gray-900 mb-3">Page Not Found</h2>
        <p className="text-gray-600 mb-8">Oops! The page you're looking for doesn't exist.</p>

        <Link to="/" className="px-8 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition inline-block">
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
