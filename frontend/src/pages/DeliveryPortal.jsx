import { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../context/AppContext";
import LiveMap from "../components/LiveMap";
import { createSocket } from "../utils/socket";
import toast from "react-hot-toast";

const DeliveryPortal = () => {
  const { axios, currency } = useContext(AppContext);
  const [deliveryBoy, setDeliveryBoy] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    vehicleNumber: "",
  });
  const [orders, setOrders] = useState([]);
  const [sharingOrderId, setSharingOrderId] = useState(null);
  const [myCoords, setMyCoords] = useState(null);
  const watchIdRef = useRef(null);
  const socketRef = useRef(null);
  const lastSentRef = useRef(0);

  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/delivery/is-auth");
      if (data.success) {
        setDeliveryBoy(data.deliveryBoy);
      }
    } catch {
      setDeliveryBoy(null);
    }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/delivery/orders");
      if (data.success) {
        setOrders(data.orders || []);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (deliveryBoy) {
      fetchOrders();
      const socket = createSocket();
      socketRef.current = socket;
      return () => {
        socket.disconnect();
        socketRef.current = null;
      };
    }
  }, [deliveryBoy]);

  // Stop GPS watcher on unmount
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const endpoint =
        authMode === "login" ? "/api/delivery/login" : "/api/delivery/register";
      const { data } = await axios.post(endpoint, form);
      if (data.success) {
        setDeliveryBoy(data.deliveryBoy);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const handleLogout = async () => {
    stopLocationSharing();
    await axios.get("/api/delivery/logout");
    setDeliveryBoy(null);
    setOrders([]);
  };

  const stopLocationSharing = () => {
    if (watchIdRef.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setSharingOrderId(null);
  };

  const startLocationSharing = (orderId) => {
    if (!navigator.geolocation) {
      return toast.error("GPS Geolocation is not supported on this device");
    }

    stopLocationSharing();
    setSharingOrderId(orderId);
    toast.success("Sharing live GPS location...");

    watchIdRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setMyCoords({ latitude, longitude });

        const now = Date.now();
        if (now - lastSentRef.current < 3000) return;
        lastSentRef.current = now;

        if (socketRef.current && socketRef.current.connected) {
          socketRef.current.emit("deliveryLocationUpdate", {
            orderId,
            latitude,
            longitude,
          });
        } else {
          try {
            await axios.post(`/api/delivery/orders/${orderId}/location`, {
              latitude,
              longitude,
            });
          } catch {
            // Silent retry on next tick
          }
        }
      },
      (err) => {
        let msg = "Unable to access GPS";
        if (err.code === err.PERMISSION_DENIED) {
          msg = "GPS permission denied. Enable location access to share live location.";
        }
        toast.error(msg);
        stopLocationSharing();
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
    );
  };

  const handleStartDelivery = async (orderId) => {
    try {
      const { data } = await axios.post(`/api/delivery/orders/${orderId}/start`);
      if (data.success) {
        toast.success("Delivery started! Share Live Location enabled.");
        fetchOrders();
        startLocationSharing(orderId);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const handleCompleteDelivery = async (orderId) => {
    try {
      const { data } = await axios.post(`/api/delivery/orders/${orderId}/complete`);
      if (data.success) {
        stopLocationSharing();
        toast.success("Order marked as Delivered!");
        fetchOrders();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  if (!deliveryBoy) {
    return (
      <div className="my-12 max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-lg p-7">
        <div className="text-center mb-5">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center text-2xl mb-2">
            🛵
          </div>
          <h1 className="text-2xl font-bold text-[#1E293B]">
            GroNest Delivery Partner
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {authMode === "login"
              ? "Sign in to view assigned deliveries and share live GPS."
              : "Register as a GroNest delivery partner."}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-3.5 text-sm">
          {authMode === "register" && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#16A34A]"
                required
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#16A34A]"
                required
              />
              <input
                type="text"
                placeholder="Vehicle Number (e.g. DL01AB1234)"
                value={form.vehicleNumber}
                onChange={(e) =>
                  setForm({ ...form, vehicleNumber: e.target.value })
                }
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#16A34A]"
              />
            </>
          )}
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#16A34A]"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#16A34A]"
            required
          />
          <button className="w-full py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold cursor-pointer transition">
            {authMode === "login" ? "Login" : "Register Partner"}
          </button>
        </form>

        <p className="text-xs text-center text-slate-500 mt-4">
          {authMode === "login" ? (
            <>
              New delivery partner?{" "}
              <button
                onClick={() => setAuthMode("register")}
                className="text-[#16A34A] font-semibold cursor-pointer"
              >
                Register here
              </button>
            </>
          ) : (
            <>
              Already registered?{" "}
              <button
                onClick={() => setAuthMode("login")}
                className="text-[#16A34A] font-semibold cursor-pointer"
              >
                Login here
              </button>
            </>
          )}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 pb-16 max-w-5xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
            Delivery Partner Portal
          </span>
          <h1 className="text-2xl font-bold text-[#1E293B]">
            Welcome, {deliveryBoy.name}
          </h1>
          <p className="text-xs text-slate-500">
            {deliveryBoy.phone} • {deliveryBoy.vehicleNumber || "Express Fleet"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {sharingOrderId && (
            <span className="px-3 py-1.5 rounded-full bg-[#DCFCE7] text-[#15803d] text-xs font-semibold animate-pulse">
              ● Sharing Live GPS
            </span>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <p className="text-lg font-bold text-[#1E293B]">
            No Assigned Orders Yet
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Orders assigned by the GroNest admin will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const addr = order.addressSnapshot || order.address;
            const custLoc =
              typeof order.deliveryLocation?.latitude === "number"
                ? {
                    latitude: order.deliveryLocation.latitude,
                    longitude: order.deliveryLocation.longitude,
                    label: "Customer Destination",
                  }
                : null;
            const isSharing = sharingOrderId === order._id;
            const isDone = ["Delivered", "Cancelled"].includes(order.status);

            return (
              <div
                key={order._id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <span className="font-mono font-bold text-sm text-[#1E293B]">
                      Order #{order._id?.slice(-8).toUpperCase()}
                    </span>
                    <span className="ml-3 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803d] text-xs font-semibold">
                      {order.status}
                    </span>
                  </div>
                  <p className="font-bold text-[#16A34A]">
                    {currency || "₹"}
                    {order.amount} ({order.paymentType})
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                  <div className="text-xs space-y-2">
                    <p className="font-bold text-slate-400 uppercase">
                      Customer Delivery Address
                    </p>
                    {addr && (
                      <p className="text-slate-700 font-medium">
                        {addr.firstName} {addr.lastName} • {addr.phone}
                        <br />
                        {addr.street}, {addr.city}, {addr.state}
                      </p>
                    )}
                    {order.deliveryLocation?.formattedAddress && (
                      <p className="text-slate-600">
                        GPS: {order.deliveryLocation.formattedAddress}
                      </p>
                    )}
                    {(order.deliveryLocation?.houseNumber ||
                      order.deliveryLocation?.landmark) && (
                      <p className="text-slate-500">
                        {order.deliveryLocation.houseNumber}{" "}
                        {order.deliveryLocation.apartment}{" "}
                        {order.deliveryLocation.landmark
                          ? `(${order.deliveryLocation.landmark})`
                          : ""}
                      </p>
                    )}
                    {order.deliveryLocation?.deliveryInstructions && (
                      <p className="text-amber-700 bg-amber-50 p-2 rounded-lg">
                        Note: {order.deliveryLocation.deliveryInstructions}
                      </p>
                    )}

                    {!isDone && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {order.status !== "Out for Delivery" && (
                          <button
                            onClick={() => handleStartDelivery(order._id)}
                            className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold cursor-pointer"
                          >
                            Start Delivery
                          </button>
                        )}
                        {order.status === "Out for Delivery" && (
                          <>
                            <button
                              onClick={() =>
                                isSharing
                                  ? stopLocationSharing()
                                  : startLocationSharing(order._id)
                              }
                              className={`px-4 py-2 rounded-xl font-semibold cursor-pointer ${
                                isSharing
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-[#DCFCE7] text-[#15803d]"
                              }`}
                            >
                              {isSharing
                                ? "Stop Sharing Location"
                                : "Share Live Location"}
                            </button>
                            <button
                              onClick={() => handleCompleteDelivery(order._id)}
                              className="px-4 py-2 rounded-xl bg-[#0F172A] text-white font-semibold cursor-pointer"
                            >
                              Mark as Delivered
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    {custLoc ? (
                      <LiveMap
                        customerLocation={custLoc}
                        deliveryLocation={
                          isSharing && myCoords
                            ? { ...myCoords, label: "Your Live GPS" }
                            : null
                        }
                        showRoute={Boolean(isSharing && myCoords)}
                        heightClass="h-48"
                      />
                    ) : (
                      <div className="h-48 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xs text-slate-400">
                        No GPS pin attached to this order
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DeliveryPortal;
