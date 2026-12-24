import { Link, useParams } from "react-router-dom";
import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";

const ProductCategory = () => {
  const { products } = useAppContext();
  const { category } = useParams();

  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category
  );

  const filteredProducts = products.filter(
    (product) =>
      product.category.toLowerCase() === category && product.inStock !== false
  );

  return (
    <div className="mt-10 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-400 mb-1">
            <Link to="/" className="hover:text-[#16A34A]">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/products" className="hover:text-[#16A34A]">
              Shop
            </Link>{" "}
            / <span className="text-[#16A34A] capitalize">{category}</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
            {searchCategory ? searchCategory.text : category}
          </h1>
        </div>
        <span className="text-sm font-medium text-slate-500">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </span>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product._id || index} product={product} />
          ))}
        </div>
      ) : (
        <div className="my-16 bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md mx-auto shadow-xs">
          <h2 className="text-xl font-bold text-[#1E293B]">
            No products found in this category
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Explore our full catalog of fresh groceries instead.
          </p>
          <Link
            to="/products"
            className="inline-block mt-5 px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold transition"
          >
            Browse All Products
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;
