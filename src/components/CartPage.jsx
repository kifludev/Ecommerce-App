import { Cart } from "../components/Cart";

export function CartPage({ cartItems, removeFromCart }) {
  return (
    <div className="p-4">
      <Cart
        cartItems={cartItems}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}
