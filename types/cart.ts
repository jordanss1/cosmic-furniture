export type CartItem = {
  id: string;
  name: string;
  price: string;
  quantity: number;
  image: string;
  href: string;
  max?: number;
};

export type CartContextType = {
  isCartOpen: boolean;
  toggleCart: () => void;
  closeCart: () => void;
  items: CartItem[];
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  addToCart: (
    cartItem: Omit<CartItem, "quantity">,
    quantity: number,
  ) => Promise<void>;
  clearCart: () => void;
};

export type RemoveCartItemResult = { ok: true } | { ok: false; error: string };
