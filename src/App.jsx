import products from "./data/product";
import ProductCard from "./components/ProductCard";
import Navbar from "./components/navbar";
import Cart from "./components/Cart";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Cart />
    </>
  );
};

export default App;
