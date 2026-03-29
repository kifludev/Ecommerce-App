export function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="bg-white p-4 shadow rounded max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between mb-4 gap-2">
        <h2 className="font-bold text-xl">Cart</h2>
        <h2 className="text-center">price</h2>
        <span className="font-semibold">Total: ${total}</span>
      </div>

      {cartItems.length === 0 ? (
        <p>No items</p>
      ) : (
        cartItems.map((item, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b py-2 gap-2"
          >
            <div className="flex justify-between w-full sm:w-auto">
              <span>{item.name}</span>
              <span className="ml-85">${item.price}</span>
            </div>

            <button
              onClick={() => removeFromCart(i)}
              className="bg-red-500 text-white px-3 py-1 rounded w-full sm:w-auto"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}
