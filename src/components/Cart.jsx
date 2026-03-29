export function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="bg-white p-4 shadow rounded max-w-4xl mx-auto">
      {/* Headers always visible */}
      <div className="grid grid-cols-3 gap-2 font-bold border-b pb-2 mb-2 text-sm sm:text-base">
        <span>Product</span>
        <span className="text-center">Price</span>
        <span className="text-right">Action</span>
      </div>

      {cartItems.length === 0 ? (
        <p>No items</p>
      ) : (
        cartItems.map((item, i) => (
          <div
            key={i}
            className="grid grid-cols-3 gap-2 items-center border-b py-2 text-sm sm:text-base"
          >
            {/* Product Name */}
            <span className="truncate">{item.name}</span>

            {/* Price */}
            <span className="text-center">${item.price}</span>

            {/* Remove button */}
            <button
              onClick={() => removeFromCart(i)}
              className="bg-red-500 text-white px-3 py-1 rounded justify-self-end"
            >
              Remove
            </button>
          </div>
        ))
      )}

      {/* Total */}
      <div className="mt-4 font-bold text-right">Total: ${total}</div>
    </div>
  );
}
