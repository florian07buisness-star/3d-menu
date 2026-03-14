'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { PizzaInfo, PIZZAS } from './PizzaData';
import { PizzaSize, useCart } from '@/store/cart';

const sizes: { key: PizzaSize; label: string }[] = [
  { key: 'S', label: 'Klein' },
  { key: 'M', label: 'Mittel' },
  { key: 'L', label: 'Groß' },
];

const sizeMultiplier: Record<PizzaSize, number> = { S: 0.8, M: 1, L: 1.3 };

export default function PizzaDetails({ activeIndex }: { activeIndex: number }) {
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('M');
  const [addAnimation, setAddAnimation] = useState(false);
  const addItem = useCart((s) => s.addItem);
  const pizza = PIZZAS[activeIndex];
  const price = (pizza.price * sizeMultiplier[selectedSize]).toFixed(2);

  const handleAdd = () => {
    addItem(pizza.name, selectedSize, pizza.price);
    setAddAnimation(true);
    setTimeout(() => setAddAnimation(false), 600);
  };

  return (
    <div className="px-6 pb-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={pizza.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-gold mb-1">{pizza.name}</h2>
          <p className="text-gray-400 text-sm mb-4">
            {pizza.ingredients.join(' · ')}
          </p>

          {/* Size selector */}
          <div className="flex justify-center gap-3 mb-4">
            {sizes.map((s) => (
              <button
                key={s.key}
                onClick={() => setSelectedSize(s.key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedSize === s.key
                    ? 'bg-gold text-bg shadow-lg shadow-gold/20'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Price */}
          <div className="text-3xl font-bold text-white mb-4">
            €{price}
          </div>

          {/* Add to cart */}
          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.95 }}
            animate={addAnimation ? { scale: [1, 1.1, 1] } : {}}
            className="w-full max-w-xs mx-auto bg-gold text-bg font-bold py-3 px-8 rounded-full text-lg hover:bg-gold-light transition-colors active:bg-gold-dark"
          >
            {addAnimation ? '✓ Hinzugefügt!' : 'In den Warenkorb'}
          </motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-5">
        {PIZZAS.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all ${
              i === activeIndex ? 'bg-gold w-6' : 'bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
