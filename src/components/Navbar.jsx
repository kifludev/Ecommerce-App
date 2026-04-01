import { Link } from "react-router-dom";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

export function Navbar({ cartCount }) {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <Link to="/Ecommerce-App" className="font-bold text-xl">
        ShopEase
      </Link>

      <Link to="/cart" className="relative">
        <ShoppingCartIcon className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 px-2 rounded-full text-sm">
            {cartCount}
          </span>
        )}
      </Link>
    </nav>
  );
}
