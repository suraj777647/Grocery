import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const resolveImageSrc = (img) => {
  if (!img) return "";
  if (img.startsWith("http") || img.startsWith("/") || img.startsWith("data:")) {
    return img;
  }
  return `${import.meta.env.VITE_BACKEND_URL}/images/${img}`;
};

const SingleProduct = () => {
  const { products, navigate, addToCart, currency } = useAppContext();
  const { id } = useParams();
  const [thumbnail, setThumbnail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const product = products.find((p) => p._id === id);

  useEffect(() => {
    if (products.length > 0 && product) {
      const related = products.filter(
        (item) => item.category === product.category && item._id !== product._id
      );
      setRelatedProducts(related.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    setThumbnail(product?.image?.[0] ? product.image[0] : null);
  }, [product]);

  if (!product) {
    return (
      <div className="my-16 bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md mx-auto shadow-xs">
        <p className="text-lg font-semibold text-[#1E293B]">
          Product not found
        </p>
        <Link
          to="/products"
          className="inline-block mt-4 px-6 py-2.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const discountPercent =
    product.price > product.offerPrice
      ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
      : 0;

  return (
    <div className="mt-8 pb-12">
      {/* Breadcrumb */}
      <p className="text-xs sm:text-sm text-slate-500">
        <Link to="/" className="hover:text-[#16A34A]">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/products" className="hover:text-[#16A34A]">
          Products
        </Link>{" "}
        /{" "}
        <Link
          to={`/products/${product.category.toLowerCase()}`}
          className="hover:text-[#16A34A]"
        >
          {product.category}
        </Link>{" "}
        / <span className="text-[#16A34A] font-medium">{product.name}</span>
      </p>

      {/* Main Product Card */}
      <div className="mt-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-3 overflow-x-auto">
            {product.image.map((image, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(image)}
                className={`w-18 h-18 sm:w-20 sm:h-20 p-1.5 bg-slate-50 rounded-xl border cursor-pointer flex items-center justify-center shrink-0 transition ${
                  thumbnail === image
                    ? "border-[#16A34A] ring-2 ring-[#DCFCE7]"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <img
                  src={resolveImageSrc(image)}
                  alt={`Thumbnail ${index + 1}`}
                  className="max-h-full object-contain"
                />
              </div>
            ))}
          </div>

          <div className="flex-1 bg-slate-50/80 border border-slate-200/70 rounded-2xl p-6 flex items-center justify-center min-h-[280px] sm:min-h-[360px] relative">
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full bg-[#16A34A] text-white">
                {discountPercent}% OFF
              </span>
            )}
            <img
              src={resolveImageSrc(thumbnail)}
              alt={product.name}
              className="max-h-72 object-contain"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803d]">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B] mt-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-1 mt-2">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <img
                    src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                    alt="star"
                    key={i}
                    className="w-4"
                  />
                ))}
              <span className="text-sm text-slate-500 ml-1.5">(4.0 Rating)</span>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <div className="flex items-baseline gap-3">
                <p className="text-3xl font-bold text-[#16A34A]">
                  {currency || "₹"}
                  {product.offerPrice}
                </p>
                {product.price > product.offerPrice && (
                  <p className="text-base text-slate-400 line-through">
                    {currency || "₹"}
                    {product.price}
                  </p>
                )}
              </div>
              <span className="text-xs text-slate-500">
                Inclusive of all taxes • Freshness guaranteed
              </span>
            </div>

            <p className="text-sm font-semibold text-[#1E293B] mt-6 mb-2">
              About This Product
            </p>
            <ul className="list-disc ml-5 space-y-1.5 text-sm text-slate-600">
              {product.description.map((desc, index) => (
                <li key={index}>{desc}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-center mt-8 gap-3 text-sm sm:text-base">
            <button
              onClick={() => addToCart(product._id)}
              className="w-full py-3.5 cursor-pointer font-semibold rounded-xl bg-[#DCFCE7] text-[#15803d] hover:bg-[#bbf7d0] transition"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product._id);
                navigate("/cart");
                scrollTo(0, 0);
              }}
              className="w-full py-3.5 cursor-pointer font-semibold rounded-xl bg-[#16A34A] text-white hover:bg-[#15803d] shadow-sm transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                You May Also Like
              </p>
              <h2 className="text-2xl font-bold text-[#1E293B] mt-0.5">
                Related Products
              </h2>
            </div>
            <button
              onClick={() => {
                navigate("/products");
                scrollTo(0, 0);
              }}
              className="text-sm font-semibold text-[#16A34A] hover:text-[#15803d] cursor-pointer"
            >
              See More →
            </button>
          </div>

          <div className="my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {relatedProducts
              .filter((p) => p.inStock)
              .map((p, index) => (
                <ProductCard key={p._id || index} product={p} />
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;
