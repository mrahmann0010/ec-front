import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    deliveryOption: 'standard',
    paymentMethod: 'cod',
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-light text-gray-900 mb-12">Checkout</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Checkout Form */}
          <div className="md:col-span-2">
            {/* Step Indicator */}
            <div className="flex gap-4 mb-12">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-2 rounded-full transition ${
                    step >= s ? 'bg-emerald-700' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            {/* Step 1: Shipping */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-light text-gray-900 mb-6">Shipping Information</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-700 focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-700 focus:outline-none"
                  />
                </div>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-700 focus:outline-none"
                />

                <textarea
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-700 focus:outline-none"
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal Code"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-700 focus:outline-none"
                  />
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition"
                >
                  Continue to Delivery
                </button>
              </motion.div>
            )}

            {/* Step 2: Delivery */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-light text-gray-900 mb-6">Delivery Options</h2>

                <div className="space-y-3">
                  {[
                    { value: 'standard', label: 'Standard Delivery (3-5 days)', price: '₹50' },
                    { value: 'express', label: 'Express Delivery (1-2 days)', price: '₹199' },
                  ].map((option) => (
                    <label key={option.value} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-emerald-700 transition">
                      <input
                        type="radio"
                        name="deliveryOption"
                        value={option.value}
                        checked={formData.deliveryOption === option.value}
                        onChange={handleChange}
                      />
                      <div className="flex-1">
                        <p className="font-medium">{option.label}</p>
                        <p className="text-sm text-gray-600">{option.price}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition"
                  >
                    Continue to Payment
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-light text-gray-900 mb-6">Payment Method</h2>

                <div className="space-y-3">
                  {[
                    { value: 'cod', label: 'Cash on Delivery' },
                    { value: 'card', label: 'Credit/Debit Card' },
                    { value: 'upi', label: 'UPI Payment' },
                  ].map((method) => (
                    <label key={method.value} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-emerald-700 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={formData.paymentMethod === method.value}
                        onChange={handleChange}
                      />
                      <span className="font-medium">{method.label}</span>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    className="flex-1 px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition"
                  >
                    Review Order
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-light text-gray-900 mb-6">Order Review</h2>

                <div className="space-y-4 pb-6 border-b border-gray-200">
                  <div>
                    <h3 className="font-medium mb-2">Shipping To</h3>
                    <p className="text-sm text-gray-600">{formData.name}</p>
                    <p className="text-sm text-gray-600">{formData.address}</p>
                    <p className="text-sm text-gray-600">{formData.city}, {formData.postalCode}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Back
                  </button>
                  <Link
                    to="/order-success"
                    className="flex-1 px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition text-center"
                  >
                    Place Order
                  </Link>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-stone-50/60 p-8 rounded-xl border border-gray-200/50 h-fit sticky top-28"
          >
            <h3 className="text-lg font-medium mb-6">Order Summary</h3>

            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
              <div className="flex justify-between text-sm">
                <span>Mustard Oil x2</span>
                <span>₹1,198</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Honey x1</span>
                <span>₹899</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Delivery</span>
                <span>₹50</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax</span>
                <span>₹378</span>
              </div>
            </div>

            <div className="flex justify-between font-medium text-lg">
              <span>Total</span>
              <span>₹2,525</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
