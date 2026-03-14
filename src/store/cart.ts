import { create } from 'zustand';

export type PizzaSize = 'S' | 'M' | 'L';

export interface CartItem {
  id: string;
  name: string;
  size: PizzaSize;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (name: string, size: PizzaSize, basePrice: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  totalItems: () => number;
  totalPrice: () => number;
}

const sizeMultiplier: Record<PizzaSize, number> = { S: 0.8, M: 1, L: 1.3 };
const sizeLabel: Record<PizzaSize, string> = { S: 'Klein', M: 'Mittel', L: 'Groß' };

export { sizeLabel };

export const useCart = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (name, size, basePrice) => {
    const price = Math.round(basePrice * sizeMultiplier[size] * 100) / 100;
    const id = `${name}-${size}`;
    set((state) => {
      const existing = state.items.find((i) => i.id === id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { id, name, size, price, quantity: 1 }] };
    });
  },
  removeItem: (id) =>
    set((state) => ({
      items: state.items
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    })),
  clearCart: () => set({ items: [] }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  setCartOpen: (open) => set({ isOpen: open }),
  totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
  totalPrice: () =>
    Math.round(get().items.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100) / 100,
}));
