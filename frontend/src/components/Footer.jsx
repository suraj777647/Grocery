import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#064E3B] text-emerald-100/80 mt-16 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-28">
      <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <img
              src="/favicon.svg"
              alt="GroNest"
              className="w-9 h-9 rounded-xl"
            />
            <div>
              <h2 className="text-2xl font-bold text-white leading-none">
                Gro<span className="text-emerald-300">Nest</span>
              </h2>
              <p className="text-[10px] text-emerald-200/80 mt-0.5">
                Freshness at Your Doorstep.
              </p>
            </div>
          </div>
          <p className="text-sm text-emerald-100/75 leading-relaxed">
            India&apos;s trusted neighborhood kirana &amp; fresh grocery store.
            Farm-fresh sabzi, fruits, dairy, atta &amp; daily essentials
            delivered in 12 minutes.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-emerald-300 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="hover:text-emerald-300 transition-colors"
              >
                All Products
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="hover:text-emerald-300 transition-colors"
              >
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link
                to="/my-orders"
                className="hover:text-emerald-300 transition-colors"
              >
                My Orders
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">
            Popular Categories
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li>
              <Link
                to="/products/vegetables"
                className="hover:text-emerald-300 transition-colors"
              >
                Organic Veggies
              </Link>
            </li>
            <li>
              <Link
                to="/products/fruits"
                className="hover:text-emerald-300 transition-colors"
              >
                Fresh Fruits
              </Link>
            </li>
            <li>
              <Link
                to="/products/dairy"
                className="hover:text-emerald-300 transition-colors"
              >
                Dairy &amp; Paneer
              </Link>
            </li>
            <li>
              <Link
                to="/products/grains"
                className="hover:text-emerald-300 transition-colors"
              >
                Atta, Rice &amp; Dal
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">
            Customer Care
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li>12-Min Express Delivery</li>
            <li>Cash on Delivery &amp; UPI</li>
            <li>100% Freshness Guarantee</li>
            <li className="text-emerald-300 font-semibold">
              support@gronest.in
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-800/80 py-5 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-emerald-200/70">
        <p>© {new Date().getFullYear()} GroNest. Freshness at Your Doorstep.</p>
        <div className="flex items-center gap-5">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms</span>
          <span className="hover:text-white cursor-pointer">Help</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
