import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const BillPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // ✅ FIXED LINE 10 - Get order data from navigation state
  const orderData = location.state?.orderData || {};
  const tableNo = orderData.tableNo || orderData.table_no || 1;
  const items = orderData.items || [];
  
  // ✅ FIXED - Safe number conversion
  const rawTotal = orderData.total || 0;
  const total = typeof rawTotal === 'number' ? rawTotal : parseFloat(rawTotal) || 0;
  
  const orderId = orderData.id || orderData._id || orderData.orderId || 'N/A';
  const estimatedTime = orderData.estimatedTime || orderData.estimated_time || 20;

  // Calculate subtotal and tax from items if total is 0
  const calculateSubtotal = () => {
    if (items.length === 0) return 0;
    return items.reduce((sum, item) => {
      const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
      const quantity = typeof item.quantity === 'number' ? item.quantity : parseFloat(item.quantity) || 0;
      return sum + (price * quantity);
    }, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.05;
  };

  const subtotal = calculateSubtotal();
  const tax = calculateTax();
  const displayTotal = total > 0 ? total : subtotal + tax;

  const handleContinue = () => {
    navigate(`/menu?table=${tableNo}&showChatbot=true`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-2 sm:p-4 md:p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        {/* Success Header - Mobile Optimized */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 sm:p-6 md:p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <div className="text-5xl sm:text-6xl md:text-7xl mb-3 sm:mb-4">✅</div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">
              Order Placed Successfully!
            </h1>
            <p className="text-green-100 text-sm sm:text-base md:text-lg">
              Thank you for your order
            </p>
          </motion.div>
        </div>

        {/* Bill Details - Mobile Optimized */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* Order Info - Mobile Stack */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 mb-4 sm:mb-6 pb-4 border-b-2 border-gray-200">
            <div className="text-center sm:text-left">
              <p className="text-gray-600 text-xs sm:text-sm">Order ID</p>
              <p className="text-xl sm:text-2xl font-bold text-gray-800">#{orderId}</p>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-gray-600 text-xs sm:text-sm">Table Number</p>
              <p className="text-xl sm:text-2xl font-bold text-orange-600">{tableNo}</p>
            </div>
          </div>

          {/* Items List - Mobile Optimized */}
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
              <span className="text-xl sm:text-2xl">📋</span>
              <span>Order Items</span>
            </h2>
            {items.length > 0 ? (
              <div className="space-y-2 sm:space-y-3">
                {items.map((item, index) => {
                  const itemPrice = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
                  const itemQuantity = typeof item.quantity === 'number' ? item.quantity : parseFloat(item.quantity) || 1;
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 * index }}
                      className="bg-gradient-to-r from-orange-50 to-pink-50 p-3 sm:p-4 rounded-xl border border-orange-100"
                    >
                      <div className="flex gap-2 sm:gap-3">
                        {/* Mobile: Smaller image */}
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden bg-white shadow-sm flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = `https://via.placeholder.com/64/FF6B6B/FFFFFF?text=${encodeURIComponent(item.name?.charAt(0) || '?')}`;
                            }}
                          />
                        </div>
                        
                        {/* Mobile: Stacked on very small screens */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-2">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">
                                {item.name || 'Unknown Item'}
                              </h3>
                              <p className="text-xs sm:text-sm text-gray-600">
                                ₹{itemPrice.toFixed(2)} × {itemQuantity}
                              </p>
                            </div>
                            <p className="font-bold text-orange-600 text-base sm:text-lg whitespace-nowrap">
                              ₹{(itemPrice * itemQuantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6 sm:py-8 text-gray-500">
                <p className="text-sm sm:text-base">No items in order</p>
              </div>
            )}
          </div>

          {/* Bill Summary - Mobile Optimized */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 border-2 border-blue-100">
            <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4">
              Bill Summary
            </h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between text-gray-700 text-sm sm:text-base">
                <span>Subtotal</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700 text-sm sm:text-base">
                <span>GST (5%)</span>
                <span className="font-semibold">₹{tax.toFixed(2)}</span>
              </div>
              <div className="border-t-2 border-blue-200 pt-2 sm:pt-3 flex justify-between items-center">
                <span className="text-base sm:text-xl font-bold text-gray-800">
                  Total Amount
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-green-600">
                  ₹{displayTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Estimated Time - Mobile Optimized */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 border-2 border-yellow-200 text-center"
          >
            <p className="text-xl sm:text-2xl mb-1 sm:mb-2">⏱️</p>
            <p className="text-gray-700 font-semibold text-sm sm:text-base mb-1">
              Estimated Preparation Time
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-orange-600">
              {estimatedTime} minutes
            </p>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Your delicious food will be served shortly!
            </p>
          </motion.div>

          {/* Continue Button - Mobile Optimized (Large Touch Target) */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleContinue}
            className="w-full bg-gradient-to-r mb-3 from-blue-500 to-purple-600 text-white py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Continue to Menu 🍽️
          </motion.button>

          {/* Continue with AI Button */}
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={() => navigate(`/chatbot?table=${tableNo}&orderId=${orderId}`)}
    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl shadow-lg hover:shadow-xl transition-all"
  >
    Continue with Robot 🤖
  </motion.button>

          {/* Info Message - Mobile Optimized */}
          <p className="text-center text-gray-500 text-xs sm:text-sm mt-3 sm:mt-5 px-3">
            You can chat with our AI assistant for any queries!
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default BillPage;