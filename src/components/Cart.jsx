import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cartSlice";

const Cart = () => {
  const { cartItems, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="p-4">
      <h2 className="font-bold text-xl mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between mb-2 items-center border-b pb-2"
            >
              <div>
                {item.name} (x{item.quantity})
              </div>
              <button
                className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
                onClick={() => dispatch(removeFromCart(item))}
              >
                Remove
              </button>
            </div>
          ))}

          <h3 className="font-bold text-lg mt-4">Total: Rs. {totalAmount}</h3>

          <button
            className="bg-red-600 text-white px-4 py-1 rounded mt-3 cursor-pointer"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
