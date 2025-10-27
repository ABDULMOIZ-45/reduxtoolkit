import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="shadow-lg p-4 rounded-lg text-center">
      <img src={product.image} className="w-full h-48 md:h-60 object-contain rounded mb-3 bg-white" />
      <h2 className="font-bold">{product.name}</h2>
      <p className="text-gray-700 mb-2">Rs. {product.price}</p>
      <button
        className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 cursor-pointer"
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
