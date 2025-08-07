import { CartItem } from '../redux/cart/types';
import { calculateTotalPrice } from './calculateTotalPrice';

export const getCartFromLS = () => {
  const data = localStorage.getItem('cart');

  const items = data?.length ? JSON.parse(data) : [];
  const totalPrice = calculateTotalPrice(items);

  return {
    items: items as CartItem[],
    totalPrice,
  };
};
