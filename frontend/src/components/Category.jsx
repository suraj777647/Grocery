import { categories } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Category = () => {
  const { navigate } = useAppContext();
  return (
    <section className="mt-14">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Browse Aisles
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-0.5">
            Shop by Category
          </h2>
        </div>
      </div>

      <div className="my-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4 items-center justify-center">
        {categories.map((category, index) => (
          <div
            key={index}
            className="group cursor-pointer py-5 px-3 rounded-2xl gap-2.5 flex flex-col items-center justify-center border border-black/5 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            style={{ backgroundColor: category.bgColor }}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              scrollTo(0, 0);
            }}
          >
            <img
              src={category.image}
              alt={category.text}
              className="max-w-24 md:max-w-28 transition-transform duration-200 group-hover:scale-110"
            />
            <p className="text-sm font-semibold text-gray-800 text-center">
              {category.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
