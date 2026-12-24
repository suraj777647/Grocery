import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems, navigate, currency } =
    useAppContext();

  const discountPercent =
    product?.price > product?.offerPrice
      ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
      : 0;

  return (
    product && (
      <div
        onClick={() => {
          navigate(
            `/product/${product.category.toLowerCase()}/${product?._id}`
          );
          scrollTo(0, 0);
        }}
        className="group relative border border-slate-200/90 rounded-2xl p-3 bg-white shadow-xs hover:shadow-lg hover:border-[#16A34A]/50 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between w-full cursor-pointer"
      >
        {discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 z-10 text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#16A34A] text-white shadow-xs">
            {discountPercent}% OFF
          </span>
        )}

        <div className="bg-slate-50/90 rounded-xl flex items-center justify-center p-3 h-36 sm:h-40 overflow-hidden mb-2.5">
          <img
            className="group-hover:scale-105 transition-transform duration-200 max-h-28 sm:max-h-32 object-contain"
            src={`${product.image[0]}`}
            alt={product.name}
          />
        </div>

        <div className="flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803d]">
                ⏱ 12 MINS
              </span>
              <span className="text-[11px] font-medium text-amber-500">
                ★ 4.8
              </span>
            </div>

            <p className="text-[#1E293B] font-semibold text-sm sm:text-[15px] line-clamp-2 leading-snug min-h-[40px]">
              {product.name}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {product.category}
            </p>
          </div>

          <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
            <div>
              <p className="text-base sm:text-lg font-bold text-[#1E293B] leading-none">
                {currency || "₹"}
                {product.offerPrice}
              </p>
              {product.price > product.offerPrice && (
                <span className="text-[11px] text-slate-400 line-through">
                  {currency || "₹"}
                  {product.price}
                </span>
              )}
            </div>

            <div onClick={(e) => e.stopPropagation()}>
              {!cartItems?.[product?._id] ? (
                <button
                  onClick={() => addToCart(product?._id)}
                  className="flex items-center justify-center bg-[#DCFCE7]/70 hover:bg-[#16A34A] hover:text-white border border-[#16A34A]/40 px-4 h-[34px] rounded-xl text-[#15803d] font-bold text-xs tracking-wide transition-colors cursor-pointer"
                >
                  ADD
                </button>
              ) : (
                <div className="flex items-center justify-between w-20 h-[34px] bg-[#16A34A] text-white rounded-xl select-none font-bold text-sm shadow-xs">
                  <button
                    onClick={() => removeFromCart(product?._id)}
                    className="cursor-pointer px-2.5 h-full hover:bg-[#15803d] rounded-l-xl"
                  >
                    -
                  </button>
                  <span className="text-xs">{cartItems[product?._id]}</span>
                  <button
                    onClick={() => addToCart(product?._id)}
                    className="cursor-pointer px-2.5 h-full hover:bg-[#15803d] rounded-r-xl"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductCard;
