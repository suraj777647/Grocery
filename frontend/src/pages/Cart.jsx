import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import LiveMap from "../components/LiveMap";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    navigate,
    cartCount,
    cartAmount,
    cartItems,
    setCartItems,
    removeFromCart,
    updateCartItem,
    axios,
    user,
    currency,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [address, setAddress] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [gpsLocation, setGpsLocation] = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState("");
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [locationDetails, setLocationDetails] = useState({
    formattedAddress: "",
    houseNumber: "",
    apartment: "",
    landmark: "",
    deliveryInstructions: "",
  });

  const getCart = () => {
    const tempArray = [];
    for (const key in cartItems) {
      const product = products.find((p) => p._id === key);
      if (product) {
        tempArray.push({ ...product, quantity: cartItems[key] });
      }
    }
    setCartArray(tempArray);
  };

  const getAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");
      if (data.success) {
        setAddress(data.addresses);
        if (data.addresses.length > 0) {
          setSelectedAddress(data.addresses[0]);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      getAddress();
    }
  }, [user]);

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  const reverseGeocode = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();
      if (data?.display_name) {
        setLocationDetails((prev) => ({
          ...prev,
          formattedAddress: data.display_name,
        }));
      }
    } catch {
      // Keep coordinates even if reverse geocoder is temporarily unavailable
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      const msg = "Geolocation is not supported by your browser.";
      setGpsError(msg);
      return toast.error(msg);
    }

    setGpsLoading(true);
    setGpsError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setGpsLocation({ latitude, longitude });
        setShowMapPicker(true);
        await reverseGeocode(latitude, longitude);
        setGpsLoading(false);
        toast.success("Current location detected! You can adjust the pin on the map.");
      },
      (err) => {
        setGpsLoading(false);
        let msg = "Unable to fetch your location.";
        if (err.code === err.PERMISSION_DENIED) {
          msg = "Location permission denied. Please allow GPS access or select a saved address.";
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          msg = "GPS signal unavailable. Please try again.";
        } else if (err.code === err.TIMEOUT) {
          msg = "Location request timed out. Please try again.";
        }
        setGpsError(msg);
        toast.error(msg);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handlePinMove = async (lat, lng) => {
    setGpsLocation({ latitude: lat, longitude: lng });
    await reverseGeocode(lat, lng);
  };

  const placeOrder = async () => {
    try {
      if (!selectedAddress) {
        return toast.error("Please select an address");
      }
      if (paymentOption === "COD") {
        const payload = {
          items: cartArray.map((item) => ({
            product: item._id,
            quantity: item.quantity,
            name: item.name,
            category: item.category,
            price: item.price,
            offerPrice: item.offerPrice,
            image: item.image,
            description: item.description,
          })),
          address: selectedAddress._id,
        };

        if (gpsLocation) {
          payload.deliveryLocation = {
            latitude: gpsLocation.latitude,
            longitude: gpsLocation.longitude,
            ...locationDetails,
          };
        }

        const { data } = await axios.post("/api/order/cod", payload);
        if (data.success) {
          toast.success(data.message);
          setCartItems({});
          navigate("/my-orders");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const subtotal = cartAmount();
  const tax = Math.floor((subtotal * 2) / 100);
  const total = subtotal + tax;

  if (cartArray.length === 0) {
    return (
      <div className="my-16 bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-md mx-auto shadow-xs">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center text-2xl font-bold mb-4">
          🛒
        </div>
        <h2 className="text-xl font-bold text-[#1E293B]">
          Your GroNest cart is empty
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Add fresh groceries, fruits, and daily essentials to get started.
        </p>
        <button
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold cursor-pointer transition"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="mt-10 pb-16 flex flex-col lg:flex-row gap-8 items-start">
      {/* Left: Cart Items */}
      <div className="flex-1 w-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <h1 className="text-2xl font-bold text-[#1E293B]">
            Shopping Cart
          </h1>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803d]">
            {cartCount()} {cartCount() === 1 ? "Item" : "Items"}
          </span>
        </div>

        <div className="hidden sm:grid grid-cols-[2.2fr_1fr_0.6fr] text-xs font-semibold uppercase tracking-wider text-slate-400 pb-3 border-b border-slate-100">
          <p>Product</p>
          <p className="text-center">Subtotal</p>
          <p className="text-right">Remove</p>
        </div>

        <div className="divide-y divide-slate-100">
          {cartArray.map((product, index) => (
            <div
              key={product._id || index}
              className="py-4 grid grid-cols-1 sm:grid-cols-[2.2fr_1fr_0.6fr] items-center gap-4"
            >
              <div className="flex items-center gap-4">
                <div
                  onClick={() => {
                    navigate(
                      `/product/${product.category.toLowerCase()}/${product._id}`
                    );
                    scrollTo(0, 0);
                  }}
                  className="cursor-pointer w-20 h-20 p-2 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-center shrink-0"
                >
                  <img
                    className="max-h-16 object-contain"
                    src={`${product.image[0]}`}
                    alt={product.name}
                  />
                </div>
                <div>
                  <p
                    onClick={() => {
                      navigate(
                        `/product/${product.category.toLowerCase()}/${product._id}`
                      );
                      scrollTo(0, 0);
                    }}
                    className="font-semibold text-[#1E293B] hover:text-[#16A34A] cursor-pointer"
                  >
                    {product.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {product.category}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-slate-600">
                    <span>Qty:</span>
                    <select
                      onChange={(e) =>
                        updateCartItem(product._id, Number(e.target.value))
                      }
                      value={cartItems[product._id]}
                      className="border border-slate-200 rounded-lg px-2 py-1 bg-slate-50 outline-none focus:border-[#16A34A]"
                    >
                      {Array(
                        cartItems[product._id] > 9 ? cartItems[product._id] : 9
                      )
                        .fill("")
                        .map((_, i) => (
                          <option key={i} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              <p className="sm:text-center font-bold text-[#1E293B]">
                {currency || "₹"}
                {product.offerPrice * product.quantity}
              </p>

              <div className="sm:text-right">
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="cursor-pointer p-2 rounded-lg text-red-500 hover:bg-red-50 transition"
                  title="Remove item"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/products")}
          className="group cursor-pointer inline-flex items-center mt-6 gap-2 text-sm text-[#16A34A] hover:text-[#15803d] font-semibold"
        >
          ← Continue Shopping
        </button>
      </div>

      {/* Right: Order Summary / Checkout */}
      <div className="w-full lg:w-[380px] bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sticky top-24">
        <h2 className="text-xl font-bold text-[#1E293B]">Order Summary</h2>
        <hr className="border-slate-100 my-4" />

        {/* Delivery Address */}
        <div className="mb-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Delivery Address
            </p>
            <button
              onClick={() => setShowAddress(!showAddress)}
              className="text-xs font-semibold text-[#16A34A] hover:underline cursor-pointer"
            >
              {showAddress ? "Close" : "Change"}
            </button>
          </div>
          <div className="relative mt-2">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed">
              {selectedAddress
                ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
                : "No delivery address selected"}
            </div>

            {showAddress && (
              <div className="absolute left-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl text-xs w-full z-20 overflow-hidden">
                {address.map((addr, index) => (
                  <p
                    key={addr._id || index}
                    onClick={() => {
                      setSelectedAddress(addr);
                      setShowAddress(false);
                    }}
                    className="text-slate-600 p-3 hover:bg-[#DCFCE7]/60 cursor-pointer border-b border-slate-100 last:border-0"
                  >
                    {addr.street}, {addr.city}, {addr.state}, {addr.country}
                  </p>
                ))}
                <p
                  onClick={() => navigate("/add-address")}
                  className="text-[#16A34A] font-semibold text-center cursor-pointer p-3 bg-[#DCFCE7]/40 hover:bg-[#DCFCE7]"
                >
                  + Add New Address
                </p>
              </div>
            )}
          </div>

          {/* Live GPS Current Location Picker */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              disabled={gpsLoading}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#15803d] text-xs font-semibold cursor-pointer transition disabled:opacity-60"
            >
              <span>📍</span>
              <span>
                {gpsLoading ? "Detecting GPS Location..." : "Use My Current Location"}
              </span>
            </button>

            {gpsError && (
              <p className="text-[11px] text-red-600 mt-1.5">{gpsError}</p>
            )}

            {showMapPicker && gpsLocation && (
              <div className="mt-3 space-y-2.5">
                <p className="text-[11px] text-slate-500">
                  Drag the green pin or tap on the map to fine-tune your exact
                  delivery spot.
                </p>
                <LiveMap
                  customerLocation={{
                    ...gpsLocation,
                    label: "Your Delivery Pin",
                  }}
                  draggableCustomerPin={true}
                  onPinMove={handlePinMove}
                  heightClass="h-48"
                />
                {locationDetails.formattedAddress && (
                  <p className="text-[11px] bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-600">
                    <strong className="text-[#1E293B]">Detected:</strong>{" "}
                    {locationDetails.formattedAddress}
                  </p>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="House / Flat No."
                    value={locationDetails.houseNumber}
                    onChange={(e) =>
                      setLocationDetails({
                        ...locationDetails,
                        houseNumber: e.target.value,
                      })
                    }
                    className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-[#16A34A]"
                  />
                  <input
                    type="text"
                    placeholder="Apartment / Floor"
                    value={locationDetails.apartment}
                    onChange={(e) =>
                      setLocationDetails({
                        ...locationDetails,
                        apartment: e.target.value,
                      })
                    }
                    className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-[#16A34A]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Nearby Landmark"
                  value={locationDetails.landmark}
                  onChange={(e) =>
                    setLocationDetails({
                      ...locationDetails,
                      landmark: e.target.value,
                    })
                  }
                  className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-[#16A34A]"
                />
                <input
                  type="text"
                  placeholder="Delivery instructions (e.g. Ring bell)"
                  value={locationDetails.deliveryInstructions}
                  onChange={(e) =>
                    setLocationDetails({
                      ...locationDetails,
                      deliveryInstructions: e.target.value,
                    })
                  }
                  className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-[#16A34A]"
                />
              </div>
            )}
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-5">
            Payment Method
          </p>
          <select
            value={paymentOption}
            onChange={(e) => setPaymentOption(e.target.value)}
            className="w-full border border-slate-200 rounded-xl bg-slate-50 px-3.5 py-2.5 mt-2 text-sm text-[#1E293B] outline-none focus:border-[#16A34A]"
          >
            <option value="COD">Cash On Delivery</option>
            <option value="Online">Online Payment</option>
          </select>
        </div>

        <hr className="border-slate-100" />

        <div className="text-sm text-slate-600 mt-4 space-y-2.5">
          <p className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-[#1E293B]">
              {currency || "₹"}
              {subtotal}
            </span>
          </p>
          <p className="flex justify-between">
            <span>Delivery Fee</span>
            <span className="text-[#16A34A] font-semibold">Free</span>
          </p>
          <p className="flex justify-between">
            <span>Tax (2%)</span>
            <span className="font-medium text-[#1E293B]">
              {currency || "₹"}
              {tax}
            </span>
          </p>
          <div className="pt-3 border-t border-slate-100 flex justify-between text-base font-bold text-[#1E293B]">
            <span>Total Amount</span>
            <span className="text-[#16A34A]">
              {currency || "₹"}
              {total}
            </span>
          </div>
        </div>

        <button
          onClick={placeOrder}
          className="w-full py-3.5 mt-6 cursor-pointer rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold shadow-sm transition"
        >
          {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
        </button>
      </div>
    </div>
  );
};

export default Cart;
