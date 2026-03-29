import products from "../data/products.json";
import { ProductCard } from "./ProductCard";

export function Home({ addToCart }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {products.map((productItem) => (
        <ProductCard
          key={productItem.id}
          product={productItem}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}
