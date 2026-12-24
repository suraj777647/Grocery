import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    searchQuery,
    setSearchQuery,
    cartCount,
    cartAmount,
    currency,
    axios,
  } = useAppContext();

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        setUser(null);
        navigate("/");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery]);

  const count = cartCount();
  const total = cartAmount();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top Indian Store Announcement Strip */}
      <div className="bg-[#064E3B] text-emerald-50 text-[11px] sm:text-xs py-1.5 px-4 text-center font-medium">
        🇮🇳 Free Home Delivery on orders above ₹199 • Express 12-Min Grocery Delivery • Freshness Guaranteed
      </div>

      <nav className="flex items-center justify-between px-4 sm:px-6 md:px-12 lg:px-20 xl:px-28 py-3 border-b border-slate-200/80 transition-all">
        {/* Left: GroNest Logo + Indian Delivery Location */}
        <div className="flex items-center gap-5">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src="/favicon.svg"
              alt="GroNest Logo"
              className="w-10 h-10 rounded-xl shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <h2 className="text-xl md:text-2xl font-bold text-[#1E293B] tracking-tight">
                Gro<span className="text-[#16A34A]">Nest</span>
              </h2>
              <p className="text-[10px] font-semibold text-emerald-700 hidden sm:block">
                FRESHNESS AT YOUR DOORSTEP
              </p>
            </div>
          </Link>

          <div className="hidden xl:flex flex-col border-l border-slate-200 pl-4">
            <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
              Delivery in 12 minutes
            </span>
            <span className="text-[11px] text-slate-500">
              India • Doorstep Express
            </span>
          </div>
        </div>

        {/* Desktop Search + Links + Cart + Account */}
        <div className="hidden sm:flex items-center gap-5 lg:gap-7">
          <Link
            to="/"
            className="text-sm font-medium text-[#1E293B] hover:text-[#16A34A] transition-colors"
          >
            Home
          </Link>
          <Link
            to="/products"
            className="text-sm font-medium text-[#1E293B] hover:text-[#16A34A] transition-colors"
          >
            Shop
          </Link>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center text-sm gap-2.5 border border-slate-200 bg-slate-50 focus-within:bg-white focus-within:border-[#16A34A] focus-within:ring-2 focus-within:ring-[#DCFCE7] px-3.5 py-2 rounded-xl w-64 xl:w-80 transition-all">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <path
                d="M10.836 10.615 15 14.695"
                stroke="#64748B"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                clipRule="evenodd"
                d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
                stroke="#64748B"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none placeholder-slate-400 text-[#1E293B] text-sm"
              type="text"
              placeholder='Search "amul milk", "atta", "paneer"...'
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Blinkit-style Cart Pill */}
          <button
            onClick={() => navigate("/cart")}
            className="cursor-pointer flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold text-xs sm:text-sm shadow-xs transition"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {count > 0 ? (
              <span>
                {count} {count === 1 ? "item" : "items"} • {currency || "₹"}
                {total}
              </span>
            ) : (
              <span>My Cart</span>
            )}
          </button>

          {/* Account */}
          {user ? (
            <div className="relative group">
              <div className="flex items-center gap-2 cursor-pointer p-1 pr-2.5 rounded-full border border-slate-200 hover:border-[#16A34A] transition">
                <img
                  src={
                    user.profileImage
                      ? `${import.meta.env.VITE_BACKEND_URL}/images/${user.profileImage}`
                      : assets.profile_icon
                  }
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-xs font-semibold text-[#1E293B] hidden md:inline max-w-[90px] truncate">
                  {user.name || "Account"}
                </span>
              </div>
              <ul className="hidden group-hover:block absolute top-11 right-0 bg-white shadow-xl border border-slate-100 py-2 w-40 rounded-xl z-40 text-sm">
                <li
                  onClick={() => navigate("/profile")}
                  className="px-4 py-2 hover:bg-[#DCFCE7] hover:text-[#15803d] cursor-pointer font-medium transition-colors"
                >
                  My Profile
                </li>
                <li
                  onClick={() => navigate("/my-orders")}
                  className="px-4 py-2 hover:bg-[#DCFCE7] hover:text-[#15803d] cursor-pointer font-medium transition-colors"
                >
                  My Orders
                </li>
                <li
                  className="cursor-pointer px-4 py-2 hover:bg-red-50 text-red-600 font-medium transition-colors"
                  onClick={logout}
                >
                  Logout
                </li>
              </ul>
            </div>
          ) : (
            <button
              onClick={() => {
                setOpen(false);
                setShowUserLogin(true);
              }}
              className="cursor-pointer px-5 py-2 border border-slate-200 hover:border-[#16A34A] hover:text-[#16A34A] transition text-[#1E293B] text-sm font-semibold rounded-xl"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 sm:hidden">
          <button
            className="relative cursor-pointer px-3 py-1.5 rounded-xl bg-[#16A34A] text-white text-xs font-semibold flex items-center gap-1.5"
            onClick={() => navigate("/cart")}
          >
            🛒 {count}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="p-2 rounded-xl border border-slate-200"
          >
            <svg
              width="20"
              height="14"
              viewBox="0 0 21 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="21" height="1.8" rx=".9" fill="#1E293B" />
              <rect y="6.5" width="21" height="1.8" rx=".9" fill="#1E293B" />
              <rect y="13" width="21" height="1.8" rx=".9" fill="#1E293B" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {open && (
          <div className="absolute top-full left-0 w-full bg-white shadow-xl border-b border-slate-200 py-5 flex flex-col items-start gap-3 px-5 text-sm sm:hidden z-50">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-[#16A34A]"
              type="text"
              placeholder='Search "amul milk", "atta", "paneer"...'
            />
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="w-full py-1.5 font-medium text-[#1E293B]"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setOpen(false)}
              className="w-full py-1.5 font-medium text-[#1E293B]"
            >
              All Products
            </Link>
            {user && (
              <>
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="w-full py-1.5 font-medium text-[#1E293B]"
                >
                  My Profile
                </Link>
                <Link
                  to="/my-orders"
                  onClick={() => setOpen(false)}
                  className="w-full py-1.5 font-medium text-[#1E293B]"
                >
                  My Orders
                </Link>
              </>
            )}
            {!user ? (
              <button
                onClick={() => {
                  setOpen(false);
                  setShowUserLogin(true);
                }}
                className="w-full cursor-pointer py-2.5 mt-1 bg-[#16A34A] hover:bg-[#15803d] transition text-white font-semibold rounded-xl"
              >
                Login / Sign Up
              </button>
            ) : (
              <button
                onClick={() => {
                  setOpen(false);
                  logout();
                }}
                className="w-full cursor-pointer py-2.5 mt-1 bg-red-50 text-red-600 font-semibold rounded-xl"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
