import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, Mic, Send, ChevronLeft, Utensils, X, Users, Heart, Coffee, PartyPopper, Briefcase } from 'lucide-react';

const ChatBotPage = () => {
  const [personality, setPersonality] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  // 🎨 6 CUSTOM RESTAURANT PERSONALITIES
  const personalities = [
    {
      id: 'family',
      label: 'Family',
      icon: '👨‍👩‍👧‍👦',
      gradient: 'from-emerald-400 via-teal-500 to-green-500',
      accentColor: 'bg-emerald-500',
      textColor: 'text-emerald-600',
      description: 'Warm family dining',
      emoji: '🍕',
      // Selection: Large happy family at restaurant
      selectionBg: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&q=80',
      // Chat: Family sharing pizza, pasta, everyone smiling
      chatBg: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=1920&q=80',
      overlayGradient: 'linear-gradient(135deg, rgba(16,185,129,0.75) 0%, rgba(20,184,166,0.68) 50%, rgba(34,197,94,0.75) 100%)',
      chatOverlay: 'linear-gradient(to bottom, rgba(16,185,129,0.88) 0%, rgba(20,184,166,0.85) 50%, rgba(34,197,94,0.88) 100%)',
      glowColor: 'rgba(16,185,129,0.6)',
      welcomeMsg: "👋 Hey wonderful family! So excited to help you all find delicious meals everyone will love! What sounds good today? 🍽️",
      features: ['Kid-Friendly Menu', 'Family Combos', 'Quick Service']
    },
    {
      id: 'friends',
      label: 'Friends',
      icon: '🎉',
      gradient: 'from-violet-500 via-purple-500 to-fuchsia-600',
      accentColor: 'bg-violet-600',
      textColor: 'text-violet-600',
      description: 'party vibe',
      emoji: '🍻',
      // Select ion: Group of friends celebrating
      selectionBg: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=80',
      // Chat: 6 friends at table, toasting, laughing, sharing food
      chatBg: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80',
      overlayGradient: 'linear-gradient(135deg, rgba(139,92,246,0.82) 0%, rgba(168,85,247,0.78) 50%, rgba(217,70,239,0.82) 100%)',
      chatOverlay: 'linear-gradient(to bottom, rgba(139,92,246,0.90) 0%, rgba(168,85,247,0.87) 50%, rgba(217,70,239,0.90) 100%)',
      glowColor: 'rgba(168,85,247,0.7)',
      welcomeMsg: "🎊 Yooo squad! Party time! Let's get this crew fed with some amazing food. What are we craving? 🔥",
      features: ['Sharing Platters', 'Party Drinks', 'Group Deals']
    },
    {
      id: 'lovies',
      label: 'Lovies',
      icon: '❤️',
      gradient: 'from-pink-400 via-rose-400 to-red-400',
      accentColor: 'bg-pink-500',
      textColor: 'text-pink-600',
      description: 'Young couples in love',
      emoji: '💕',
      // Selection: Young couple laughing, casual
      selectionBg: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1920&q=80',
      // Chat: Young couple sharing food, playful, fun, smiling
      chatBg: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80',
      overlayGradient: 'linear-gradient(135deg, rgba(244,114,182,0.80) 0%, rgba(251,113,133,0.75) 50%, rgba(248,113,113,0.80) 100%)',
      chatOverlay: 'linear-gradient(to bottom, rgba(244,114,182,0.88) 0%, rgba(251,113,133,0.85) 50%, rgba(248,113,113,0.88) 100%)',
      glowColor: 'rgba(244,114,182,0.7)',
      welcomeMsg: "💕 Aww, hey lovebirds! Ready to share some yummy food together? Let me help you find something delicious! 😊",
      features: ['Share-able Dishes', 'Sweet Treats', 'Cozy Seating']
    },
    {
      id: 'couples',
      label: 'Couples',
      icon: '💑',
      gradient: 'from-rose-600 via-red-600 to-pink-700',
      accentColor: 'bg-rose-600',
      textColor: 'text-rose-700',
      description: 'Romantic date night',
      emoji: '🌹',
      // Selection: Romantic couple at elegant table
      selectionBg: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1920&q=80',
      // Chat: Couple enjoying wine, candlelight, romantic setting
      chatBg: 'https://images.unsplash.com/photo-1502301103665-0b95cc738daf?w=1920&q=80',
      overlayGradient: 'linear-gradient(135deg, rgba(225,29,72,0.82) 0%, rgba(220,38,38,0.78) 50%, rgba(219,39,119,0.82) 100%)',
      chatOverlay: 'linear-gradient(to bottom, rgba(225,29,72,0.90) 0%, rgba(220,38,38,0.87) 50%, rgba(219,39,119,0.90) 100%)',
      glowColor: 'rgba(225,29,72,0.7)',
      welcomeMsg: "🌹 Good evening! Welcome to this special moment. I'll help create the perfect romantic dining experience for you both. 💫",
      features: ['Wine Pairing', 'Romantic Ambiance', 'Premium Dishes']
    },
    {
      id: 'singles',
      label: 'Singles',
      icon: '🙋',
      gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
      accentColor: 'bg-cyan-600',
      textColor: 'text-cyan-700',
      description: 'Fun solo enjoying alone time',
      emoji: '😎',
      // Selection: Person enjoying meal alone, relaxed
      selectionBg: 'https://images.unsplash.com/photo-1522336572468-97b06e8ef143?w=1920&q=80',
      // Chat: Solo diner with coffee, food, enjoying the moment, smiling
      chatBg: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1920&q=80',
      overlayGradient: 'linear-gradient(135deg, rgba(6,182,212,0.80) 0%, rgba(59,130,246,0.75) 50%, rgba(99,102,241,0.80) 100%)',
      chatOverlay: 'linear-gradient(to bottom, rgba(6,182,212,0.88) 0%, rgba(59,130,246,0.85) 50%, rgba(99,102,241,0.88) 100%)',
      glowColor: 'rgba(6,182,212,0.6)',
      welcomeMsg: "😎 Hey there! Solo adventure time? Awesome! Let's find you something absolutely delicious to enjoy. What's your vibe today? 🎯",
      features: ['Solo Portions', 'Comfort Food', 'Quick Service']
    },
    {
      id: 'colleagues',
      label: 'Colleagues',
      icon: '👔',
      gradient: 'from-slate-600 via-gray-600 to-zinc-700',
      accentColor: 'bg-slate-600',
      textColor: 'text-slate-700',
      description: 'Team lunch',
      emoji: '🤝',
      // Selection: Office workers at lunch
      selectionBg: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1920&q=80',
      // Chat: Colleagues at restaurant meeting, discussing, friendly atmosphere
      chatBg: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80',
      overlayGradient: 'linear-gradient(135deg, rgba(51,65,85,0.82) 0%, rgba(75,85,99,0.78) 50%, rgba(63,63,70,0.82) 100%)',
      chatOverlay: 'linear-gradient(to bottom, rgba(51,65,85,0.90) 0%, rgba(75,85,99,0.87) 50%, rgba(63,63,70,0.90) 100%)',
      glowColor: 'rgba(51,65,85,0.6)',
      welcomeMsg: "🤝 Hey team! Great to have you here for lunch. Let's find something delicious that everyone will enjoy. What's the mood today? 👍",
      features: ['Team Portions', 'Quick Service', 'Split Bills']
    }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (personality) {
      const theme = personalities.find(p => p.id === personality);
      setMessages([{
        role: 'assistant',
        content: theme.welcomeMsg
      }]);
    }
  }, [personality]);

const sendMessage = async () => {
  if (!inputMessage.trim() || isLoading) return;

  const userMessage = inputMessage.trim();
  setInputMessage('');

  const newMessages = [...messages, { role: 'user', content: userMessage }];
  setMessages(newMessages);
  setIsLoading(true);

  try {
    const response = await fetch('http://localhost:5001/api/chatbot', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: userMessage,
        conversationHistory: newMessages,
        personality: 'general',   // IMPORTANT → general chatbot
        tableNo: null,
        orderId: null
      })
    });

    const data = await response.json();

    setMessages([
      ...newMessages,
      {
        role: 'assistant',
        content: data.reply || 'Sorry, I could not understand that.'
      }
    ]);
  } catch (error) {
    console.error('Chatbot error:', error);
    setMessages([
      ...newMessages,
      {
        role: 'assistant',
        content: '⚠️ Server error. Please try again.'
      }
    ]);
  } finally {
    setIsLoading(false);
  }
};


  const selectedTheme = personalities.find(p => p.id === personality);

  // ===============================================
  // PERSONALITY SELECTION SCREEN
  // ===============================================
  if (!personality) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, -40, 0],
              y: [0, 50, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.25, 0.45, 0.25],
              x: [0, 30, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-7xl"
          >
            {/* Header */}
            <div className="text-center mb-16">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 1, bounce: 0.5 }}
                className="inline-block mb-8"
              >
                <div className="w-36 h-36 bg-gradient-to-br from-purple-400 via-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
                  <Sparkles className="w-20 h-20 text-white" />
                </div>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-7xl font-bold text-white mb-6 tracking-tight"
              >
                AI Restaurant Assistant
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xl sm:text-3xl text-purple-200 mb-6 font-light"
              >
                Choose Your Personalized Dining Experience
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full border border-white/20 shadow-xl"
              >
                <Utensils className="w-6 h-6 text-purple-300" />
                <span className="text-purple-200 text-lg font-semibold">Table #1</span>
              </motion.div>
            </div>

            {/* Personality Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {personalities.map((p, index) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, type: "spring", stiffness: 100 }}
                  whileHover={{ y: -15, scale: 1.03 }}
                  onClick={() => setPersonality(p.id)}
                  className="cursor-pointer group"
                >
                  <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
                    {/* Background Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                      style={{ backgroundImage: `url(${p.selectionBg})` }}
                    />
                    
                    {/* Gradient Overlay */}
                    <div
                      className="absolute inset-0"
                      style={{ background: p.overlayGradient }}
                    />
                    
                    {/* Glow Effect on Hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        boxShadow: `inset 0 0 120px ${p.glowColor}, 0 0 60px ${p.glowColor}`
                      }}
                    />
                    
                    {/* Content */}
                    <div className="relative h-full p-8 flex flex-col justify-between">
                      {/* Top Badge */}
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 3 }}
                        className="self-start"
                      >
                        <div className="bg-white/25 backdrop-blur-md px-5 py-3 rounded-full border-2 border-white/40 flex items-center gap-3 shadow-lg">
                          <span className="text-4xl">{p.emoji}</span>
                          <span className="text-white font-bold text-lg">{p.label}</span>
                        </div>
                      </motion.div>
                      
                      {/* Center Icon */}
                      <motion.div
                        className="text-center"
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.7, type: "spring" }}
                      >
                        <div className="inline-block text-9xl drop-shadow-2xl filter brightness-110">
                          {p.icon}
                        </div>
                      </motion.div>
                      
                      {/* Bottom Info */}
                      <div className="space-y-4">
                        <p className="text-white text-xl font-semibold text-center drop-shadow-lg">
                          {p.description}
                        </p>
                        
                       
                      </div>
                    </div>
                    
                    {/* Animated Border on Hover */}
                    <div className="absolute inset-0 border-4 border-white/0 group-hover:border-white/70 rounded-3xl transition-all duration-300" />
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-16 text-center space-y-4"
            >
              <div className="flex items-center justify-center gap-6 text-purple-300 flex-wrap">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-lg">AI-Powered</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-lg">Personalized</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mic className="w-5 h-5" />
                  <span className="text-lg">Voice Support</span>
                </div>
              </div>
              <p className="text-purple-400 text-sm">
                Powered by Advanced AI • Available 24/7 • Happy Dining Experience
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ===============================================
  // CHAT INTERFACE
  // ===============================================
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Restaurant Background with Happy Faces */}
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${selectedTheme.chatBg})` }}
      />
      
      {/* Colored Overlay */}
      <div
        className="fixed inset-0"
        style={{ background: selectedTheme.chatOverlay }}
      />
      
      {/* Subtle Pattern */}
      <div className="fixed inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Header */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`relative z-10 bg-gradient-to-r ${selectedTheme.gradient} shadow-2xl border-b-4 border-white/20`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setPersonality(null);
                  setMessages([]);
                }}
                className="w-14 h-14 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/40 hover:bg-white/35 transition-all shadow-lg"
              >
                <ChevronLeft className="w-7 h-7 text-white" />
              </motion.button>
              
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-6xl drop-shadow-2xl"
                >
                  {selectedTheme.icon}
                </motion.div>
                
                <div>
                  <h1 className="text-2xl sm:text-4xl font-bold text-white flex items-center gap-3 drop-shadow-lg">
                    {selectedTheme.label}
                    <span className="text-2xl">{selectedTheme.emoji}</span>
                  </h1>
                  <p className="text-white/95 text-sm sm:text-base font-medium mt-1">
                    {selectedTheme.description}
                  </p>
                </div>
              </div>
            </div>
            
            
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="max-w-4xl mx-auto space-y-6 pb-32">
          <AnimatePresence mode="popLayout">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="flex items-end gap-3 max-w-[85%] sm:max-w-[80%]">
                  {message.role === 'assistant' && (
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className={`w-12 h-12 ${selectedTheme.accentColor} rounded-full flex items-center justify-center shadow-xl border-2 border-white flex-shrink-0`}
                    >
                      <Sparkles className="w-6 h-6 text-white" />
                    </motion.div>
                  )}
                  
                  <div
                    className={`${
                      message.role === 'user'
                        ? `${selectedTheme.accentColor} text-white border-white/40`
                        : 'bg-white/95 backdrop-blur-xl text-gray-800 border-gray-200'
                    } rounded-3xl p-6 shadow-2xl border-2 relative`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200">
                        <span className={`font-bold text-lg ${selectedTheme.textColor}`}>
                          AI Assistant
                        </span>
                      </div>
                    )}
                    <p className={`text-base sm:text-lg leading-relaxed whitespace-pre-wrap ${
                      message.role === 'user' ? 'font-medium' : 'font-normal'
                    }`}>
                      {message.content}
                    </p>
                    
                    <div className={`mt-3 text-xs ${
                      message.role === 'user' ? 'text-white/70' : 'text-gray-500'
                    }`}>
                      {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>

                  {message.role === 'user' && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center shadow-xl border-2 border-gray-200 flex-shrink-0"
                    >
                      <Users className="w-6 h-6 text-gray-700" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex items-end gap-3">
                <div className={`w-12 h-12 ${selectedTheme.accentColor} rounded-full flex items-center justify-center shadow-xl border-2 border-white animate-pulse`}>
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border-2 border-gray-200">
                  <div className="flex items-center gap-3">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ 
                          y: [0, -12, 0],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.8,
                          delay: i * 0.15,
                          ease: "easeInOut"
                        }}
                        className={`w-4 h-4 ${selectedTheme.accentColor} rounded-full shadow-lg`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-0 left-0 right-0 z-20 bg-white/98 backdrop-blur-2xl "
      >
        <div className="max-w-4xl mx-auto p-4 sm:p-6">
          {/* Quick Replies */}
          

          {/* Input */}
          <div className="flex gap-3 items-center">
            <motion.button
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsListening(!isListening)}
              className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl transition-all border-3 ${
                isListening
                  ? 'bg-red-500 text-white border-red-300 animate-pulse scale-110'
                  : `${selectedTheme.accentColor} text-white border-white hover:shadow-2xl`
              }`}
            >
              <Mic className="w-7 h-7" />
            </motion.button>
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder={isListening ? "🎤 Listening..." : "Type your message..."}
                disabled={isLoading || isListening}
                className="w-full px-6 py-5 rounded-2xl border-3 border-gray-300 focus:border-gray-500 focus:outline-none bg-white shadow-xl text-lg font-medium transition-all placeholder:text-gray-400"
                style={{ fontSize: '16px' }}
              />
              {inputMessage && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  onClick={() => setInputMessage('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </motion.button>
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.15, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={sendMessage}
              disabled={isLoading || !inputMessage.trim()}
              className={`w-16 h-16 ${selectedTheme.accentColor} text-white rounded-2xl flex items-center justify-center hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl border-3 border-white`}
            >
              <Send className="w-7 h-7" />
            </motion.button>
          </div>
          
          {isListening && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-center"
            >
              <div className="inline-flex items-center gap-3 bg-red-50 px-6 py-3 rounded-full border-2 border-red-200 shadow-lg">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-3 h-3 bg-red-500 rounded-full"
                />
                <span className="text-red-600 font-bold text-lg">Listening... Speak now</span>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ChatBotPage;