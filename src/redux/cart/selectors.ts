import { RootState } from '../store';

export const selectCart = (state: RootState) => state.cart;

export const selectCartItemById = (id: string) => (state: RootState) =>
  state.cart.items.find((obj) => obj.id === id) || { count: 0 }; // Дефолтное значение
