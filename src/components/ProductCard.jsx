export function ProductCard({ product, addToCart }) {
  const imageUrl = new URL(`../assets/images/${product.image}`, import.meta.url)
    .href;

  return (
    <div className="bg-white p-4 shadow rounded hover:shadow-lg">
      <img src={imageUrl} className="h-40 w-full object-cover mb-4 rounded" />
      <h2 className="text-black font-bold">{product.name}</h2>
      <p className="text-black">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-blue-600 text-white px-4 py-2 mt-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
