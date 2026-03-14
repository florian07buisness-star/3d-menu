'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCart, sizeLabel } from '@/store/cart';

export default function CartSheet() {
  const { items, isOpen, setCartOpen, removeItem, clearCart, totalPrice, totalItems } =
    useCart();

  return (
    <>
      {/* Floating cart badge */}
      <motion.button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gold text-bg w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-gold/30"
        whileTap={{ scale: 0.9 }}
        animate={totalItems() > 0 ? { scale: [1, 1.15, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {totalItems() > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
            {totalItems()}
          </span>
        )}
      </motion.button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/60 z-50"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-[#141414] rounded-t-3xl max-h-[70vh] overflow-auto"
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 bg-white/20 rounded-full" />
              </div>

              <div className="px-6 pb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Warenkorb</h3>
                  {items.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-sm text-red-400 hover:text-red-300"
                    >
                      Leeren
                    </button>
                  )}
                </div>

                {items.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Dein Warenkorb ist leer
                  </p>
                ) : (
                  <>
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between py-3 border-b border-white/10"
                      >
                        <div>
                          <p className="text-white font-medium">{item.name}</p>
                          <p className="text-gray-500 text-sm">
                            {sizeLabel[item.size]} · €{item.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-gold font-bold">×{item.quantity}</span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-gray-500 hover:text-red-400 text-lg leading-none"
                          >
                            −
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                      <span className="text-white font-bold text-lg">Gesamt</span>
                      <span className="text-gold font-bold text-xl">
                        €{totalPrice().toFixed(2)}
                      </span>
                    </div>

                    <button className="w-full mt-4 bg-gold text-bg font-bold py-3 rounded-full text-lg hover:bg-gold-light transition-colors">
                      Bestellen
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
