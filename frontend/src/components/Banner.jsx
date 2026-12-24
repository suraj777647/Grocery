import { Link } from "react-router-dom";
import { assets, dummyProducts } from "../assets/assets";
import Grocery3DBackground from "./Grocery3DBackground";
import { useAppContext } from "../context/AppContext";

const Banner = () => {
  const { products, navigate, currency } = useAppContext();
  const allProducts = products.length > 0 ? products : dummyProducts;
  const featured = [...allProducts]
    .filter((item) => item.inStock !== false && item.price > item.offerPrice)
    .sort(
      (a, b) =>
        (b.price - b.offerPrice) / b.price - (a.price - a.offerPrice) / a.price
    )
    .slice(0, 4);

  return (
    <section className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/20 min-h-[460px] md:min-h-[520px] flex items-center">
      {/* Live 3D Grocery Aisle & Floating Items Background */}
      <Grocery3DBackground />

      {/* Gradient readability overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/65 to-emerald-900/40 pointer-events-none" />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 sm:px-10 md:px-14 py-12">
        {/* Left Hero Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-emerald-200 text-xs sm:text-sm font-medium backdrop-blur-md mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live 3D Store • Express 15-Min Delivery
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight max-w-xl">
            GroNest:{" "}
            <span className="text-emerald-300">Freshness at Your Doorstep.</span>
          </h1>

          <p className="mt-4 text-emerald-100/85 text-sm sm:text-base max-w-lg leading-relaxed">
            Shop farm-fresh vegetables, organic fruits, daily dairy, and pantry
            essentials straight from our digital aisles to your doorstep.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-7">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold shadow-lg shadow-emerald-950/40 transition-all"
            >
              Shop Fresh Now
              <img
                src={assets.white_arrow_icon}
                alt="arrow"
                className="w-4 brightness-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium border border-white/25 backdrop-blur-md transition-all"
            >
              Explore Deals
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-emerald-100/80">
            <div className="flex items-center gap-2">
              <span className="text-emerald-300 font-bold text-base">500+</span>
              Fresh Products
            </div>
            <div className="h-4 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="text-emerald-300 font-bold text-base">4.9★</span>
              Customer Rating
            </div>
            <div className="h-4 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="text-emerald-300 font-bold text-base">100%</span>
              Quality Checked
            </div>
          </div>
        </div>

        {/* Right 3D Glassmorphic Store Showcase */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="animate-float-3d bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <p className="text-white font-semibold text-sm tracking-wide">
                Inside Today&apos;s Store • Offers
              </p>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/25 text-amber-200 border border-amber-300/40">
                HOT DEALS
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {featured.map((item) => {
                const off = Math.round(
                  ((item.price - item.offerPrice) / item.price) * 100
                );
                return (
                  <div
                    key={item._id}
                    onClick={() => {
                      navigate(
                        `/product/${item.category.toLowerCase()}/${item._id}`
                      );
                      scrollTo(0, 0);
                    }}
                    className="relative group cursor-pointer bg-white/95 hover:bg-white rounded-xl p-3 transition-all hover:-translate-y-0.5 shadow-md"
                  >
                    {off > 0 && (
                      <span className="absolute top-2 left-2 z-10 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                        {off}% OFF
                      </span>
                    )}
                    <div className="h-20 flex items-center justify-center bg-emerald-50/70 rounded-lg mb-2 overflow-hidden">
                      <img
                        src={item.image[0]}
                        alt={item.name}
                        className="h-16 object-contain group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <p className="text-gray-800 font-medium text-xs truncate">
                      {item.name}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-emerald-700 font-bold text-sm">
                        {currency || "₹"}
                        {item.offerPrice}
                      </span>
                      <span className="text-[11px] text-gray-400 line-through">
                        {currency || "₹"}
                        {item.price}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
