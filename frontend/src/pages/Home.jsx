import { Link } from "react-router-dom";
import Banner from "../components/Banner";
import BestSeller from "../components/BestSeller";
import Category from "../components/Category";
import NewsLetter from "../components/NewsLetter";
import ProductCard from "../components/ProductCard";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const PROMO_CARDS = [
  {
    title: "Subah ka Nashta",
    subtitle: "Fresh Milk, Paneer, Bread & Eggs",
    badge: "UP TO 20% OFF",
    bg: "from-rose-50 to-orange-50 border-orange-200/70",
    btn: "bg-[#1E293B] text-white",
    img: assets.amul_milk_image,
    path: "/products/dairy",
  },
  {
    title: "Taza Sabzi Mandi",
    subtitle: "Farm-picked Organic Vegetables Daily",
    badge: "FARM FRESH",
    bg: "from-emerald-50 to-teal-50 border-emerald-200/70",
    btn: "bg-[#16A34A] text-white",
    img: assets.organic_vegitable_image,
    path: "/products/vegetables",
  },
  {
    title: "Chai & Instant Cravings",
    subtitle: "Maggi, Soups, Cold Drinks & Snacks",
    badge: "12 MIN DELIVERY",
    bg: "from-amber-50 to-yellow-50 border-amber-200/70",
    btn: "bg-[#1E293B] text-white",
    img: assets.maggi_image,
    path: "/products/instant",
  },
  {
    title: "Atta, Dal & Chawal",
    subtitle: "Monthly Kirana & Pantry Staples",
    badge: "SUPER SAVER",
    bg: "from-sky-50 to-indigo-50 border-sky-200/70",
    btn: "bg-[#16A34A] text-white",
    img: assets.basmati_rice_image,
    path: "/products/grains",
  },
];

const FEATURES = [
  {
    icon: assets.delivery_truck_icon,
    title: "12-Min Express Delivery",
    desc: "Superfast doorstep delivery across your neighborhood.",
  },
  {
    icon: assets.leaf_icon,
    title: "100% Farm Fresh",
    desc: "Handpicked organic produce sourced daily from Indian farms.",
  },
  {
    icon: assets.coin_icon,
    title: "Best Kirana Prices",
    desc: "Wholesale savings & daily combo deals on essentials.",
  },
  {
    icon: assets.trust_icon,
    title: "Quality Assured",
    desc: "Hygienic packaging with instant replacement support.",
  },
];

const Home = () => {
  const { products } = useAppContext();

  const specialOffers = [...products]
    .filter((p) => p.inStock && p.price > p.offerPrice)
    .sort(
      (a, b) =>
        (b.price - b.offerPrice) / b.price - (a.price - a.offerPrice) / a.price
    )
    .slice(0, 5);

  return (
    <div className="mt-5 md:mt-7">
      <Banner />

      {/* Indian Quick-Commerce Promo Cards (Blinkit/Zepto Style) */}
      <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {PROMO_CARDS.map((card, i) => (
          <Link
            key={i}
            to={card.path}
            onClick={() => scrollTo(0, 0)}
            className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${card.bg} p-5 flex items-center justify-between gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all`}
          >
            <div className="z-10">
              <span className="inline-block text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-white/90 text-[#15803d] border border-emerald-200">
                {card.badge}
              </span>
              <h3 className="text-lg font-bold text-[#1E293B] mt-2 leading-snug">
                {card.title}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 max-w-[170px]">
                {card.subtitle}
              </p>
              <span
                className={`inline-block mt-3 text-xs font-semibold px-3.5 py-1.5 rounded-lg ${card.btn}`}
              >
                Order Now
              </span>
            </div>
            <img
              src={card.img}
              alt={card.title}
              className="w-24 h-24 object-contain group-hover:scale-110 transition-transform shrink-0"
            />
          </Link>
        ))}
      </section>

      <Category />
      <BestSeller />

      {/* Special Offers Section */}
      {specialOffers.length > 0 && (
        <section className="mt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                Maha Bachat Deals
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1E293B] mt-0.5">
                Special Offers
              </h2>
            </div>
            <Link
              to="/products"
              onClick={() => scrollTo(0, 0)}
              className="text-sm font-semibold text-[#16A34A] hover:text-[#15803d] transition"
            >
              View All →
            </Link>
          </div>
          <div className="my-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {specialOffers.map((product, index) => (
              <ProductCard key={product._id || index} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Customer Benefits Strip */}
      <section className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map((feat, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-[#16A34A]/40 hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] flex items-center justify-center shrink-0">
              <img src={feat.icon} alt={feat.title} className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1E293B] text-sm">
                {feat.title}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{feat.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <NewsLetter />
    </div>
  );
};

export default Home;
