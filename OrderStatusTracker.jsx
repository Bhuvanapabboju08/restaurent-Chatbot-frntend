import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import io from 'socket.io-client';
import { API_BASE_URL } from './config';

const OrderStatusTracker = ({ tableNo, orderId, orderData }) => {
  const [status, setStatus] = useState('pending');
  const [socket, setSocket] = useState(null);
  const [showBill, setShowBill] = useState(false);
  const [orderDetails, setOrderDetails] = useState(orderData);

  const statusConfig = {
    pending: {
      label: 'Order Placed',
      icon: '📝',
      color: 'bg-blue-500',
      description: 'Your order has been received'
    },
    confirmed: {
      label: 'Confirmed',
      icon: '✅',
      color: 'bg-green-500',
      description: 'Chef has confirmed your order'
    },
    preparing: {
      label: 'Being Prepared',
      icon: '👨‍🍳',
      color: 'bg-orange-500',
      description: 'Your delicious meal is being prepared'
    },
    ready: {
      label: 'Ready to Serve',
      icon: '🍽️',
      color: 'bg-purple-500',
      description: 'Your order is ready!'
    },
    served: {
      label: 'Served',
      icon: '✨',
      color: 'bg-emerald-500',
      description: 'Enjoy your meal!'
    }
  };

  useEffect(() => {
    const newSocket = io(API_BASE_URL, {
      transports: ['websocket'],
      reconnection: true
    });

    setSocket(newSocket);

    newSocket.on('orderStatusUpdate', (data) => {
      if (data.orderId === orderId) {
        setStatus(data.status);
        if (data.status === 'ready') {
          setShowBill(true);
        }
      }
    });

    return () => newSocket.close();
  }, [orderId]);

  useEffect(() => {
    if (orderData) {
      setShowBill(true);
      const timer = setTimeout(() => setShowBill(false), 10000);
      return () => clearTimeout(timer);
    }
  }, [orderData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-3 sm:p-4">
      {/* Header - Mobile Optimized */}
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                Table {tableNo}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500">Order #{orderId?.slice(-6)}</p>
            </div>
            <div className="text-3xl sm:text-4xl">{statusConfig[status]?.icon}</div>
          </div>
        </motion.div>

        {/* Order Status Progress - Mobile Optimized */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6"
        >
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 sm:mb-6">Order Status</h2>

          {/* Progress Bar - Mobile Compact */}
          <div className="relative">
            {Object.keys(statusConfig).map((statusKey, index) => {
              const isActive = Object.keys(statusConfig).indexOf(status) >= index;
              const isCurrent = status === statusKey;

              return (
                <div key={statusKey} className="flex items-center mb-6 sm:mb-8 last:mb-0">
                  {/* Timeline Line */}
                  {index < Object.keys(statusConfig).length - 1 && (
                    <div className="absolute left-5 sm:left-6 top-10 sm:top-12 w-0.5 h-12 sm:h-16 bg-gray-200">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: isActive ? '100%' : 0 }}
                        transition={{ duration: 0.5 }}
                        className={statusConfig[statusKey].color.replace('bg-', 'bg-opacity-50 bg-')}
                      />
                    </div>
                  )}

                  {/* Status Icon - Mobile Smaller */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`
                      relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center
                      ${isActive ? statusConfig[statusKey].color : 'bg-gray-200'}
                      ${isCurrent ? 'ring-4 ring-offset-2 ring-opacity-50 ' + statusConfig[statusKey].color : ''}
                      transition-all duration-300
                    `}
                  >
                    <span className="text-xl sm:text-2xl">
                      {isActive ? statusConfig[statusKey].icon : '⏳'}
                    </span>
                  </motion.div>

                  {/* Status Text - Mobile Smaller */}
                  <div className="ml-3 sm:ml-4 flex-1">
                    <h3 className={`font-semibold text-sm sm:text-base ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>
                      {statusConfig[statusKey].label}
                    </h3>
                    <p className={`text-xs sm:text-sm ${isActive ? 'text-gray-600' : 'text-gray-400'}`}>
                      {statusConfig[statusKey].description}
                    </p>
                  </div>

                  {/* Current Status Pulse */}
                  {isCurrent && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Order Items - Mobile Optimized */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6"
        >
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Your Order</h2>
          <div className="space-y-2 sm:space-y-3">
            {orderDetails?.items?.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                <div className="flex-1 min-w-0 mr-2">
                  <p className="font-medium text-gray-800 text-sm sm:text-base truncate">{item.name}</p>
                  <p className="text-xs sm:text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-gray-800 text-sm sm:text-base whitespace-nowrap">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* Total - Mobile Optimized */}
          <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-base sm:text-lg font-bold text-gray-800">Total</span>
              <span className="text-xl sm:text-2xl font-bold text-green-600">
                ₹{orderDetails?.total?.toFixed(2)}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bill Popup - Mobile Full Screen */}
        <AnimatePresence>
          {showBill && (
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              className="fixed top-0 left-0 right-0 sm:top-4 sm:left-1/2 sm:transform sm:-translate-x-1/2 z-50 w-full sm:max-w-md px-0 sm:px-4"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-none sm:rounded-3xl shadow-2xl overflow-hidden"
              >
                {/* Close Button - Mobile Optimized */}
                <button
                  onClick={() => setShowBill(false)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all z-10"
                >
                  <span className="text-white text-xl">×</span>
                </button>

                <div className="p-4 sm:p-6">
                  {/* Header - Mobile Compact */}
                  <div className="text-center mb-4 sm:mb-6">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                      className="text-5xl sm:text-6xl mb-2"
                    >
                      🎉
                    </motion.div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
                      Order Confirmed!
                    </h2>
                    <p className="text-white text-opacity-90 text-xs sm:text-sm">
                      Table {tableNo} • Order #{orderId?.slice(-6)}
                    </p>
                  </div>

                  {/* Bill Details - Mobile Compact */}
                  <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-3 sm:mb-4">
                    <div className="space-y-1.5 sm:space-y-2">
                      {orderDetails?.items?.map((item, index) => (
                        <div key={index} className="flex justify-between text-white text-sm sm:text-base">
                          <span className="truncate mr-2">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="font-semibold whitespace-nowrap">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-white border-opacity-30 mt-2 sm:mt-3 pt-2 sm:pt-3">
                      <div className="flex justify-between text-white text-sm sm:text-base">
                        <span className="font-semibold">Subtotal</span>
                        <span>₹{orderDetails?.total?.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-white text-xs sm:text-sm mt-1">
                        <span>Tax (5%)</span>
                        <span>₹{(orderDetails?.total * 0.05).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-white font-bold text-lg sm:text-xl mt-2">
                        <span>Total</span>
                        <span>₹{(orderDetails?.total * 1.05).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Estimated Time - Mobile Compact */}
                  <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-3 text-center mb-3 sm:mb-4">
                    <p className="text-white text-opacity-80 text-xs sm:text-sm">Estimated Time</p>
                    <p className="text-white font-bold text-xl sm:text-2xl">15-20 min</p>
                  </div>

                  {/* Action Buttons - Mobile Stack */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <button
                      onClick={() => setShowBill(false)}
                      className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-2.5 sm:py-3 rounded-lg sm:rounded-xl transition-all text-sm sm:text-base"
                    >
                      Track Order
                    </button>
                    <button
                      onClick={() => window.location.href = `/menu?table=${tableNo}&showChatbot=true`}
                      className="bg-white text-purple-600 font-semibold py-2.5 sm:py-3 rounded-lg sm:rounded-xl hover:shadow-lg transition-all text-sm sm:text-base"
                    >
                      Chat with Us
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OrderStatusTracker;