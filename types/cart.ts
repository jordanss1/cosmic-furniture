export type CartItem = {
  id: string;
  name: string;
  price: string;
  quantity: number;
  image: string;
  href: string;
  max?: number;
};

export type RemoveItemInput = {
  id: string;
  name: string;
};

export type CartContextType = {
  isCartOpen: boolean;
  toggleCart: () => void;
  closeCart: () => void;
  items: CartItem[];
  removeItem: (item: RemoveItemInput) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
};

export type RemoveCartItemResult = { ok: true } | { ok: false; error: string };
