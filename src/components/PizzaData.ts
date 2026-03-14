export interface PizzaInfo {
  name: string;
  price: number;
  ingredients: string[];
  toppingColor: string;
  toppings: ToppingType[];
}

export type ToppingType = 'mozzarella' | 'tomato' | 'pepperoni' | 'olive' | 'mushroom' | 'ham' | 'arugula' | 'tuna' | 'gorgonzola' | 'parmesan' | 'fold';

export const PIZZAS: PizzaInfo[] = [
  {
    name: 'Margherita',
    price: 8.5,
    ingredients: ['Tomatensoße', 'Mozzarella', 'Basilikum'],
    toppingColor: '#f5f5dc',
    toppings: ['mozzarella', 'tomato'],
  },
  {
    name: 'Diavola',
    price: 10.5,
    ingredients: ['Tomatensoße', 'Mozzarella', 'Scharfe Salami', 'Chili'],
    toppingColor: '#cc3333',
    toppings: ['mozzarella', 'pepperoni'],
  },
  {
    name: 'Quattro Formaggi',
    price: 11,
    ingredients: ['Mozzarella', 'Gorgonzola', 'Parmesan', 'Fontina'],
    toppingColor: '#fff8dc',
    toppings: ['mozzarella', 'gorgonzola', 'parmesan'],
  },
  {
    name: 'Prosciutto e Rucola',
    price: 12,
    ingredients: ['Tomatensoße', 'Mozzarella', 'Prosciutto', 'Rucola'],
    toppingColor: '#f5c6aa',
    toppings: ['mozzarella', 'ham', 'arugula'],
  },
  {
    name: 'Tonno',
    price: 10,
    ingredients: ['Tomatensoße', 'Mozzarella', 'Thunfisch', 'Oliven', 'Zwiebeln'],
    toppingColor: '#b8c9d6',
    toppings: ['mozzarella', 'tuna', 'olive'],
  },
  {
    name: 'Calzone',
    price: 11.5,
    ingredients: ['Tomatensoße', 'Mozzarella', 'Schinken', 'Champignons'],
    toppingColor: '#e8d5b7',
    toppings: ['fold'],
  },
];
