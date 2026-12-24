import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import LiveMap from "../components/LiveMap";
import { createSocket } from "../utils/socket";
import toast from "react-hot-toast";

const TIMELINE_STEPS = [
  { key: "Order Placed", label: "Order Placed", tsKey: "placedAt" },
  { key: "Order Confirmed", label: "Order Confirmed", tsKey: "confirmedAt" },
  { key: "Preparing Order", label: "Preparing Order", tsKey: "preparingAt" },
  { key: "Out for Delivery", label: "Out for Delivery", tsKey: "outForDeliveryAt" },
  { key: "Delivered", label: "Delivered", tsKey: "deliveredAt" },
];

const getStepIndex = (status = "") => {
  const s = status.toLowerCase();
  if (s.includes("deliver") && !s.includes("out for")) return 4;
  if (s.includes("out for") || s.includes("ship")) return 3;
  if (s.includes("prepar")) return 2;
  if (s.includes("confirm")) return 1;
  return 0;
};

const TrackOrder = () => {
  const { orderId } = useParams();
  const { axios, currency } = useContext(AppContext);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [deliveryLoc, setDeliveryLoc] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [socketConnected, setSocketConnected] = useState(false);

  const fetchOrder = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const { data } = await axios.get(`/api/order/track/${orderId}`);
      if (data.success) {
        setOrder(data.order);
        if (
          data.order.deliveryBoyLocation?.latitude &&
          data.order.status === "Out for Delivery"
        ) {
          setDeliveryLoc(data.order.deliveryBoyLocation);
        } else {
          setDeliveryLoc(null);
        }
      } else {
        setErrorMsg(data.message || "Unable to load tracking");
      }
    } catch (error) {
      setErrorMsg(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  // Real-time Socket.IO room subscription
  useEffect(() => {
    if (!order?._id) return;

    const socket = createSocket();

    socket.on("connect", () => {
      setSocketConnected(true);
      socket.emit("joinOrderRoom", order._id, (ack) => {
        if (ack && !ack.success) {
          toast.error(ack.message || "Tracking room access denied");
        }
      });
    });

    socket.on("disconnect", () => {
      setSocketConnected(false);
    });

    socket.on("deliveryLocationUpdated", (payload) => {
      if (payload.orderId === order._id) {
        setDeliveryLoc({
          latitude: payload.latitude,
          longitude: payload.longitude,
          updatedAt: payload.updatedAt,
        });
      }
    });

    socket.on("orderStatusUpdated", (payload) => {
      if (payload.orderId === order._id) {
        setOrder((prev) =>
          prev
            ? {
                ...prev,
                status: payload.status,
                statusTimestamps:
                  payload.statusTimestamps || prev.statusTimestamps,
                deliveryBoy: payload.deliveryBoy || prev.deliveryBoy,
              }
            : prev
        );
        toast.success(`Order status: ${payload.status}`);
      }
    });

    socket.on("trackingEnded", (payload) => {
      if (payload.orderId === order._id) {
        setDeliveryLoc(null);
        setRouteInfo(null);
        setOrder((prev) => (prev ? { ...prev, status: payload.status } : prev));
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [order?._id]);

  if (loading) {
    return (
      <div className="my-12 max-w-5xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 animate-pulse space-y-4">
        <div className="h-6 bg-slate-200 rounded w-1/3" />
        <div className="h-80 bg-slate-100 rounded-2xl" />
      </div>
    );
  }

  if (errorMsg || !order) {
    return (
      <div className="my-16 max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs">
        <p className="text-lg font-bold text-[#1E293B]">
          {errorMsg || "Order not found"}
        </p>
        <Link
          to="/my-orders"
          className="inline-block mt-4 px-6 py-2.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold"
        >
          Back to My Orders
        </Link>
      </div>
    );
  }

  const customerLoc =
    typeof order.deliveryLocation?.latitude === "number" &&
    typeof order.deliveryLocation?.longitude === "number"
      ? {
          latitude: order.deliveryLocation.latitude,
          longitude: order.deliveryLocation.longitude,
          label: "Customer Delivery Destination",
        }
      : null;

  const activeDeliveryLoc =
    order.status === "Out for Delivery" &&
    typeof deliveryLoc?.latitude === "number"
      ? {
          latitude: deliveryLoc.latitude,
          longitude: deliveryLoc.longitude,
          label: order.deliveryBoy?.name
            ? `${order.deliveryBoy.name} (Delivery Partner)`
            : "Delivery Partner",
        }
      : null;

  const currentStep = getStepIndex(order.status);
  const isCancelled = order.status === "Cancelled";
  const addr = order.addressSnapshot || order.address;

  return (
    <div className="mt-8 pb-16 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
        <div>
          <Link
            to="/my-orders"
            className="text-xs font-semibold text-[#16A34A] hover:underline"
          >
            ← Back to My Orders
          </Link>
          <h1 className="text-2xl font-bold text-[#1E293B] mt-1">
            Live Order Tracking{" "}
            <span className="font-mono text-base text-slate-500">
              #{order._id?.slice(-8).toUpperCase()}
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Current Status:{" "}
            <strong className="text-[#16A34A]">{order.status}</strong> • Total:{" "}
            {currency || "₹"}
            {order.amount}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
              socketConnected
                ? "bg-[#DCFCE7] text-[#15803d]"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                socketConnected ? "bg-[#16A34A] animate-pulse" : "bg-amber-500"
              }`}
            />
            {socketConnected ? "Live Updates Active" : "Connecting..."}
          </span>
        </div>
      </div>

      {/* Main Grid: Map + Info Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map Column */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs space-y-3">
          {customerLoc || activeDeliveryLoc ? (
            <LiveMap
              customerLocation={customerLoc}
              deliveryLocation={activeDeliveryLoc}
              showRoute={Boolean(customerLoc && activeDeliveryLoc)}
              onRouteInfo={setRouteInfo}
              heightClass="h-72 sm:h-[420px]"
            />
          ) : (
            <div className="h-72 sm:h-[360px] rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center p-6">
              <p className="text-base font-bold text-[#1E293B]">
                {order.status === "Delivered"
                  ? "Order Delivered — Live Tracking Ended"
                  : isCancelled
                  ? "Order Cancelled — Tracking Stopped"
                  : "Waiting for GPS Coordinates"}
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                {order.status === "Out for Delivery"
                  ? "The delivery partner has not started sharing live GPS yet."
                  : "Live map tracking activates when the delivery partner starts your delivery."}
              </p>
            </div>
          )}

          {/* Real Route Info & Last Update */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 px-1">
            <div className="flex flex-wrap items-center gap-4">
              {routeInfo && activeDeliveryLoc && (
                <>
                  <span className="px-3 py-1 rounded-lg bg-[#DCFCE7] text-[#15803d] font-semibold">
                    Distance: {routeInfo.distanceKm} km
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-[#1E293B] font-semibold">
                    Est. Arrival: ~{routeInfo.durationMin} mins
                  </span>
                </>
              )}
            </div>
            {deliveryLoc?.updatedAt && activeDeliveryLoc && (
              <span className="text-slate-400">
                Last GPS update:{" "}
                {new Date(deliveryLoc.updatedAt).toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-4 space-y-5">
          {/* Delivery Partner Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Delivery Partner
            </p>
            {order.deliveryBoy ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold text-lg">
                    🛵
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#1E293B]">
                      {order.deliveryBoy.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {order.deliveryBoy.vehicleNumber || "GroNest Express"}
                    </p>
                  </div>
                </div>
                {order.deliveryBoy.phone && (
                  <a
                    href={`tel:${order.deliveryBoy.phone}`}
                    className="px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white text-xs font-semibold transition"
                  >
                    Call
                  </a>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Delivery partner will be assigned shortly.
              </p>
            )}
          </div>

          {/* Delivery Destination Snapshot */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs text-xs space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Delivery Address
            </p>
            {order.deliveryLocation?.formattedAddress && (
              <p className="text-[#1E293B] font-medium">
                {order.deliveryLocation.formattedAddress}
              </p>
            )}
            {(order.deliveryLocation?.houseNumber ||
              order.deliveryLocation?.apartment) && (
              <p className="text-slate-600">
                {order.deliveryLocation.houseNumber}{" "}
                {order.deliveryLocation.apartment}
              </p>
            )}
            {order.deliveryLocation?.landmark && (
              <p className="text-slate-500">
                Landmark: {order.deliveryLocation.landmark}
              </p>
            )}
            {addr && (
              <p className="text-slate-500 pt-1">
                {addr.firstName} {addr.lastName} — {addr.street}, {addr.city},{" "}
                {addr.state}
              </p>
            )}
          </div>

          {/* 5-Step Delivery Status Timeline */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Delivery Timeline
            </p>
            {isCancelled ? (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-semibold">
                Order Cancelled
              </div>
            ) : (
              <div className="space-y-4">
                {TIMELINE_STEPS.map((step, idx) => {
                  const completed = idx <= currentStep;
                  const ts = order.statusTimestamps?.[step.tsKey];
                  return (
                    <div key={step.key} className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          completed
                            ? "bg-[#16A34A] text-white"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {completed ? "✓" : idx + 1}
                      </span>
                      <div>
                        <p
                          className={`text-xs font-semibold ${
                            completed ? "text-[#1E293B]" : "text-slate-400"
                          }`}
                        >
                          {step.label}
                        </p>
                        {ts && (
                          <p className="text-[11px] text-slate-400">
                            {new Date(ts).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
