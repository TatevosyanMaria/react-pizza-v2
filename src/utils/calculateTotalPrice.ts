import { CartItem } from '../redux/cart/types';

export function calculateTotalPrice(items: CartItem[]): number {
  return items.reduce((sum, obj) => obj.price * obj.count + sum, 0);
}
