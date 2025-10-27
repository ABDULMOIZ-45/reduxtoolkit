import { useSelector } from "react-redux";

const Navbar = () => {
  const { totalQuantity } = useSelector((state) => state.cart);

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Redux Cart</h1>
      <div className="font-semibold">Cart Items: {totalQuantity}</div>
    </nav>
  );
};

export default Navbar;
