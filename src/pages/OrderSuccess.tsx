import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccess() {
  return (
    <div className="min-h-screen bg-white pt-20 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CheckCircle className="w-20 h-20 text-emerald-700 mx-auto mb-6" />
        </motion.div>

        <h1 className="text-4xl font-light text-gray-900 mb-3">Order Confirmed!</h1>
        <p className="text-gray-600 mb-2">Thank you for your purchase</p>
        
        <div className="bg-stone-50/60 p-6 rounded-xl border border-gray-200/50 mb-8 text-left">
          <h3 className="font-medium mb-3">Order Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Order Number</span>
              <span className="font-medium">HAR-2024-0891</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Estimated Delivery</span>
              <span className="font-medium">April 23, 2024</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Amount</span>
              <span className="font-medium">₹2,525</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Link to="/" className="w-full px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition block">
            Continue Shopping
          </Link>
          <Link to="/account" className="w-full px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition block">
            View Orders
          </Link>
        </div>

        <p className="text-xs text-gray-600 mt-6">
          A confirmation email has been sent to your email address.
        </p>
      </motion.div>
    </div>
  );
}
