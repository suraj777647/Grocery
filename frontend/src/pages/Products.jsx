import { useState, useEffect, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";
import { categories } from "../assets/assets";

const Products = () => {
  const { products, searchQuery, setSearchQuery, currency } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(400);
  const [offersOnly, setOffersOnly] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [showFilters, setShowFilters] = useState(true);

  const inStockProducts = useMemo(
    () => products.filter((p) => p.inStock !== false),
    [products]
  );

  const categoryCounts = useMemo(() => {
    const counts = {};
    inStockProducts.forEach((p) => {
      const key = p.category.toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }, [inStockProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...inStockProducts];

    if (selectedCategory !== "All") {
      list = list.filter(
        (product) =>
          product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (offersOnly) {
      list = list.filter((product) => product.price > product.offerPrice);
    }

    list = list.filter((product) => product.offerPrice <= maxPrice);

    if (searchQuery.length > 0) {
      list = list.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.offerPrice - b.offerPrice);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.offerPrice - a.offerPrice);
    } else if (sortBy === "discount") {
      list.sort(
        (a, b) =>
          (b.price - b.offerPrice) / b.price -
          (a.price - a.offerPrice) / a.price
      );
    }

    return list;
  }, [inStockProducts, selectedCategory, offersOnly, maxPrice, searchQuery, sortBy]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setSelectedCategory("All");
    }
  }, [searchQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setMaxPrice(400);
    setOffersOnly(false);
    setSortBy("relevance");
  };

  return (
    <div className="mt-6 pb-14">
      {/* Top Banner Strip */}
      <div className="rounded-2xl bg-gradient-to-r from-[#DCFCE7] via-emerald-50 to-amber-50 border border-emerald-200/70 px-6 py-7 text-center mb-6">
        <h1 className="text-2xl sm:text-4xl font-bold text-[#1E293B]">
          Fresh &amp; Organic{" "}
          <span className="text-[#16A34A]">Indian Groceries</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
          {searchQuery
            ? `Showing search results for "${searchQuery}"`
            : `Discover ${inStockProducts.length}+ daily essentials, sabzi, fruits, dairy & kirana staples`}
        </p>
        <div className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-white border border-emerald-200 text-xs font-semibold text-[#15803d] shadow-xs">
          <span>🇮🇳 100% Quality Checked</span>
          <span>•</span>
          <span>Free Delivery over {currency || "₹"}199</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Sidebar Filters */}
        {showFilters && (
          <aside className="w-full lg:w-64 shrink-0 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 lg:sticky lg:top-28">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="font-bold text-[#1E293B] text-base">Filters</h2>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-[#16A34A] hover:underline cursor-pointer"
              >
                Clear All
              </button>
            </div>

            {/* Offers Only Toggle */}
            <label className="flex items-center gap-2.5 mt-4 cursor-pointer text-sm font-medium text-[#1E293B]">
              <input
                type="checkbox"
                checked={offersOnly}
                onChange={(e) => setOffersOnly(e.target.checked)}
                className="accent-[#16A34A] w-4 h-4 rounded"
              />
              <span>Special Offers Only</span>
            </label>

            {/* Categories List */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                Categories
              </p>
              <div className="space-y-1.5">
                <button
                  onClick={() => setSelectedCategory("All")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
                    selectedCategory === "All"
                      ? "bg-[#DCFCE7] text-[#15803d]"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span>All Items</span>
                  <span>({inStockProducts.length})</span>
                </button>
                {categories.map((cat) => {
                  const active =
                    selectedCategory.toLowerCase() === cat.path.toLowerCase();
                  return (
                    <button
                      key={cat.path}
                      onClick={() => setSelectedCategory(cat.path)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
                        active
                          ? "bg-[#DCFCE7] text-[#15803d]"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span>{cat.text}</span>
                      <span>
                        ({categoryCounts[cat.path.toLowerCase()] || 0})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range */}
            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1E293B] mb-2">
                <span>Max Price</span>
                <span className="text-[#16A34A]">
                  {currency || "₹"}
                  {maxPrice}
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={400}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#16A34A] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>{currency || "₹"}20</span>
                <span>{currency || "₹"}400+</span>
              </div>
            </div>
          </aside>
        )}

        {/* Right: Sort Bar + Product Grid */}
        <div className="flex-1 w-full">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs px-4 py-3 flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#1E293B] hover:border-[#16A34A] cursor-pointer transition"
              >
                {showFilters ? "✕ Hide Filters" : "☰ Show Filters"}
              </button>
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                <strong className="text-[#1E293B]">
                  {filteredProducts.length}
                </strong>{" "}
                products found
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <span className="text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-1.5 bg-slate-50 text-[#1E293B] font-medium outline-none focus:border-[#16A34A]"
              >
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product._id || index} product={product} />
              ))}
            </div>
          ) : (
            <div className="my-12 bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md mx-auto shadow-xs">
              <p className="text-lg font-semibold text-[#1E293B]">
                No matching products found
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Try resetting your filters or searching another grocery item.
              </p>
              <button
                onClick={resetFilters}
                className="mt-5 px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold cursor-pointer transition"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
