'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from './Header';
import PizzaDetails from './PizzaDetails';
import CartSheet from './CartSheet';

const PizzaCarousel = dynamic(() => import('./PizzaCarousel'), { ssr: false });

export default function MenuApp() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="min-h-screen bg-bg text-white flex flex-col">
      <Header />
      <PizzaCarousel activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
      <PizzaDetails activeIndex={activeIndex} />
      <CartSheet />
    </div>
  );
}
