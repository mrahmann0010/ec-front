import { motion } from 'framer-motion';
import { User, Package, MapPin, Heart, LogOut } from 'lucide-react';
import { useState } from 'react';

export default function Account() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-light text-gray-900 mb-12">My Account</h1>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-1"
          >
            <div className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                      activeTab === tab.id
                        ? 'bg-emerald-700 text-white'
                        : 'text-gray-700 hover:bg-stone-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 transition text-red-600 font-medium">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-3"
          >
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-light text-gray-900">My Profile</h2>
                <div className="bg-stone-50/60 p-6 rounded-xl border border-gray-200/50">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">Name</label>
                      <input type="text" defaultValue="John Doe" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">Email</label>
                      <input type="email" defaultValue="john@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">Phone</label>
                      <input type="tel" defaultValue="+91 98765 43210" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                    </div>
                  </div>
                  <button className="mt-6 px-6 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition">
                    Update Profile
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-light text-gray-900">Order History</h2>
                <div className="space-y-4">
                  {[
                    { id: 'HAR-2024-0891', date: 'Apr 20, 2024', status: 'Delivered', total: '₹2,525' },
                    { id: 'HAR-2024-0890', date: 'Apr 15, 2024', status: 'Delivered', total: '₹1,299' },
                  ].map((order) => (
                    <div key={order.id} className="p-4 border border-gray-200 rounded-lg hover:border-emerald-700 transition">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-gray-600">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-emerald-700">{order.status}</p>
                          <p className="text-sm font-medium">{order.total}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-light text-gray-900">Saved Addresses</h2>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-medium mb-2">Home</p>
                  <p className="text-sm text-gray-600">123 Main Street, City, 12345</p>
                  <button className="text-emerald-700 text-sm mt-3 hover:underline">Edit</button>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-light text-gray-900">My Wishlist</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {['🫒', '🍯', '🌶️'].map((emoji, i) => (
                    <div key={i} className="p-4 border border-gray-200 rounded-lg hover:border-emerald-700 transition text-center">
                      <div className="text-4xl mb-2">{emoji}</div>
                      <p className="text-sm font-medium">Product Name</p>
                      <p className="text-emerald-700 text-sm">₹599</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
