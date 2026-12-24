import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const normalizeStatus = (status = "") => {
  const s = status.toLowerCase();
  if (s.includes("cancel")) return "Cancelled";
  if (s.includes("deliver") && !s.includes("out for")) return "Delivered";
  if (s.includes("ship") || s.includes("out for") || s.includes("dispatch"))
    return "Shipped";
  return "Processing";
};

const getTrackingStepIndex = (status = "") => {
  const s = status.toLowerCase();
  if (s.includes("deliver") && !s.includes("out for")) return 3;
  if (s.includes("ship") || s.includes("out for") || s.includes("dispatch"))
    return 2;
  if (s.includes("confirm") || s.includes("pack")) return 1;
  return 0;
};

const STATUS_BADGE = {
  Processing: "bg-amber-50 text-amber-700 border-amber-200",
  Shipped: "bg-sky-50 text-sky-700 border-sky-200",
  Delivered: "bg-[#DCFCE7] text-[#15803d] border-emerald-200",
  Cancelled: "bg-red-50 text-red-600 border-red-200",
};

const FILTER_TABS = [
  "All Orders",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const TRACKING_STEPS = [
  "Order Placed",
  "Confirmed",
  "Shipped / Out for Delivery",
  "Delivered",
];

const isOrderCancellable = (status = "") => {
  const s = status.toLowerCase();
  return ["order placed", "pending", "confirmed", "processing"].includes(s);
};

const CANCELLATION_REASONS = [
  "Ordered by mistake",
  "Found a better price elsewhere",
  "Delivery is taking too long",
  "Want to change delivery address",
  "Other",
];

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Orders");
  const [expandedDetailsId, setExpandedDetailsId] = useState(null);
  const [expandedTrackId, setExpandedTrackId] = useState(null);
  const [cancelTargetOrder, setCancelTargetOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelling, setCancelling] = useState(false);

  const { axios, user, navigate, currency, addToCart } =
    useContext(AppContext);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/order/user");
      if (data.success) {
        setMyOrders(data.orders || []);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const stats = useMemo(() => {
    const counts = {
      total: myOrders.length,
      Processing: 0,
      Shipped: 0,
      Delivered: 0,
      Cancelled: 0,
    };
    myOrders.forEach((order) => {
      const bucket = normalizeStatus(order.status);
      counts[bucket] = (counts[bucket] || 0) + 1;
    });
    return counts;
  }, [myOrders]);

  const filteredOrders = useMemo(() => {
    return myOrders.filter((order) => {
      const bucket = normalizeStatus(order.status);
      if (activeFilter !== "All Orders" && bucket !== activeFilter) {
        return false;
      }
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const idMatch = order._id?.toLowerCase().includes(q);
        const itemMatch = order.items?.some((item) =>
          item.product?.name?.toLowerCase().includes(q)
        );
        return idMatch || itemMatch;
      }
      return true;
    });
  }, [myOrders, activeFilter, searchTerm]);

  const handleBuyAgain = (order) => {
    let added = 0;
    order.items?.forEach((item) => {
      if (item.product?._id) {
        addToCart(item.product._id);
        added += 1;
      }
    });
    if (added > 0) {
      navigate("/cart");
      scrollTo(0, 0);
    } else {
      toast.error("Products from this order are unavailable");
    }
  };

  const handleConfirmCancel = async (e) => {
    e.preventDefault();
    if (!cancelTargetOrder) return;
    setCancelling(true);
    try {
      const { data } = await axios.post(
        `/api/order/cancel/${cancelTargetOrder._id}`,
        { reason: cancelReason }
      );
      if (data.success) {
        toast.success(data.message || "Order cancelled successfully");
        setMyOrders((prev) =>
          prev.map((o) =>
            o._id === cancelTargetOrder._id
              ? {
                  ...o,
                  status: data.order?.status || "Cancelled",
                  cancelledAt: data.order?.cancelledAt || new Date().toISOString(),
                  cancellationReason:
                    data.order?.cancellationReason ?? cancelReason,
                  refundStatus: data.order?.refundStatus || o.refundStatus,
                }
              : o
          )
        );
        setCancelTargetOrder(null);
        setCancelReason("");
        fetchOrders();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setCancelling(false);
    }
  };

  const curr = currency || "₹";

  return (
    <div className="mt-8 pb-16 max-w-6xl mx-auto">
      {/* 1. Header + Search Orders */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
            GroNest Account
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B] mt-0.5">
            My Orders
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track your deliveries, inspect order details, and reorder fresh
            groceries in one click.
          </p>
        </div>

        <div className="w-full md:w-80 flex items-center gap-2.5 bg-white border border-slate-200 focus-within:border-[#16A34A] focus-within:ring-2 focus-within:ring-[#DCFCE7] rounded-xl px-3.5 py-2.5 shadow-xs transition">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="shrink-0 text-slate-400"
          >
            <path
              d="M10.836 10.615 15 14.695"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              clipRule="evenodd"
              d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Order ID or item..."
            className="w-full bg-transparent outline-none text-sm text-[#1E293B] placeholder-slate-400"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 2. Order Statistics */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Orders",
            value: stats.total,
            bg: "bg-[#DCFCE7]",
            text: "text-[#16A34A]",
            icon: "📦",
          },
          {
            label: "Processing Orders",
            value: stats.Processing,
            bg: "bg-amber-50",
            text: "text-amber-600",
            icon: "⏳",
          },
          {
            label: "Shipped Orders",
            value: stats.Shipped,
            bg: "bg-sky-50",
            text: "text-sky-600",
            icon: "🚚",
          },
          {
            label: "Delivered Orders",
            value: stats.Delivered,
            bg: "bg-emerald-50",
            text: "text-[#15803d]",
            icon: "✓",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs flex items-center justify-between gap-3"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-[#1E293B] mt-1">
                {stat.value}
              </p>
            </div>
            <div
              className={`w-11 h-11 rounded-xl ${stat.bg} ${stat.text} flex items-center justify-center text-lg font-bold shrink-0`}
            >
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Order Filter Tabs */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        {FILTER_TABS.map((tab) => {
          const count = tab === "All Orders" ? stats.total : stats[tab] || 0;
          const active = activeFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition flex items-center gap-2 ${
                active
                  ? "bg-[#16A34A] text-white shadow-xs"
                  : "bg-white text-[#1E293B] border border-slate-200 hover:border-[#16A34A]"
              }`}
            >
              <span>{tab}</span>
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse space-y-4"
            >
              <div className="h-5 bg-slate-200 rounded w-1/3" />
              <div className="h-16 bg-slate-100 rounded-xl" />
            </div>
          ))}
        </div>
      ) : myOrders.length === 0 ? (
        /* 7. Empty State */
        <div className="my-12 bg-white rounded-2xl border border-slate-200/80 p-10 text-center max-w-md mx-auto shadow-xs">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#DCFCE7] flex items-center justify-center mb-4">
            <img
              src={assets.box_icon}
              alt="No Orders Yet"
              className="w-11 h-11 object-contain"
            />
          </div>
          <h2 className="text-xl font-bold text-[#1E293B]">No Orders Yet</h2>
          <p className="text-sm text-slate-500 mt-1.5">
            You haven&apos;t placed any grocery orders yet. Explore fresh items
            and get them delivered in minutes.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="mt-6 px-7 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold cursor-pointer shadow-xs transition"
          >
            Start Shopping
          </button>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="my-10 bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto shadow-xs">
          <p className="text-base font-bold text-[#1E293B]">
            No matching orders found
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Try switching filter tabs or clearing your search query.
          </p>
          <button
            onClick={() => {
              setActiveFilter("All Orders");
              setSearchTerm("");
            }}
            className="mt-4 px-5 py-2 rounded-xl bg-[#DCFCE7] text-[#15803d] text-xs font-semibold cursor-pointer"
          >
            Show All Orders
          </button>
        </div>
      ) : (
        /* 4. Order Cards */
        <div className="mt-6 space-y-5">
          {filteredOrders.map((order, index) => {
            const bucket = normalizeStatus(order.status);
            const totalQty =
              order.items?.reduce((sum, i) => sum + (i.quantity || 1), 0) || 0;
            const showDetails = expandedDetailsId === order._id;
            const showTrack = expandedTrackId === order._id;
            const currentStep = getTrackingStepIndex(order.status);
            const isCancelled = bucket === "Cancelled";

            return (
              <div
                key={order._id || index}
                className="bg-white border border-slate-200/90 rounded-2xl shadow-xs hover:shadow-md transition-shadow overflow-hidden"
              >
                {/* Card Top Meta Bar */}
                <div className="bg-slate-50/90 px-5 py-3.5 border-b border-slate-200/70 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center gap-4">
                    <div>
                      <span className="text-[11px] text-slate-400 block">
                        ORDER ID
                      </span>
                      <span className="font-mono font-semibold text-[#1E293B]">
                        #{order._id?.slice(-8).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">
                        ORDER DATE
                      </span>
                      <span className="font-medium text-slate-700">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">
                        ITEMS
                      </span>
                      <span className="font-medium text-slate-700">
                        {totalQty} {totalQty === 1 ? "item" : "items"}
                      </span>
                    </div>
                    {order.estimatedDelivery && (
                      <div>
                        <span className="text-[11px] text-slate-400 block">
                          EST. DELIVERY
                        </span>
                        <span className="font-medium text-[#16A34A]">
                          {new Date(order.estimatedDelivery).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-3 py-1 rounded-full border text-xs font-semibold ${
                        STATUS_BADGE[bucket] || STATUS_BADGE.Processing
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600">
                      {order.paymentType} •{" "}
                      <strong
                        className={
                          order.isPaid ? "text-[#16A34A]" : "text-amber-600"
                        }
                      >
                        {order.isPaid ? "Paid" : "Pending"}
                      </strong>
                    </span>
                    <span className="text-base font-bold text-[#16A34A] ml-1">
                      {curr}
                      {order.amount}
                    </span>
                  </div>
                </div>

                {/* Items Preview List */}
                <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="space-y-3 flex-1">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3.5">
                        <div className="w-14 h-14 p-1.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-center shrink-0">
                          <img
                            src={`${item.product?.image?.[0] || ""}`}
                            alt={item.product?.name || "Grocery Item"}
                            className="max-h-11 object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-sm text-[#1E293B] truncate">
                            {item.product?.name || "Grocery Item"}
                          </p>
                          <p className="text-xs text-slate-500">
                            {item.product?.category || "Grocery"} • Qty:{" "}
                            {item.quantity || 1} × {curr}
                            {item.product?.offerPrice || 0}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 5. Action Buttons */}
                  <div className="flex flex-wrap sm:flex-nowrap lg:flex-col xl:flex-row items-center gap-2.5 shrink-0">
                    <button
                      onClick={() =>
                        setExpandedDetailsId(showDetails ? null : order._id)
                      }
                      className="px-4 py-2 rounded-xl border border-slate-200 hover:border-[#16A34A] text-xs font-semibold text-[#1E293B] cursor-pointer transition"
                    >
                      {showDetails ? "Hide Details" : "View Details"}
                    </button>
                    <button
                      onClick={() => navigate(`/track-order/${order._id}`)}
                      className="px-4 py-2 rounded-xl bg-[#DCFCE7] hover:bg-[#bbf7d0] text-xs font-semibold text-[#15803d] cursor-pointer transition"
                    >
                      Live Track
                    </button>
                    {isOrderCancellable(order.status) && (
                      <button
                        onClick={() => {
                          setCancelTargetOrder(order);
                          setCancelReason("");
                        }}
                        className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-semibold text-red-600 cursor-pointer transition"
                      >
                        Cancel Order
                      </button>
                    )}
                    <button
                      onClick={() => handleBuyAgain(order)}
                      className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-xs font-semibold text-white cursor-pointer shadow-xs transition"
                    >
                      Buy Again
                    </button>
                  </div>
                </div>

                {/* Cancellation & Refund Info Banner */}
                {isCancelled && (
                  <div className="mx-5 mb-4 p-3.5 rounded-xl bg-red-50/80 border border-red-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="text-red-700 space-y-0.5">
                      <p className="font-semibold">
                        Order Cancelled
                        {order.cancelledAt
                          ? ` on ${new Date(order.cancelledAt).toLocaleString()}`
                          : ""}
                      </p>
                      {order.cancellationReason && (
                        <p className="text-red-600">
                          Reason: {order.cancellationReason}
                        </p>
                      )}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white border border-red-200 text-slate-700 font-medium">
                      Refund Status:{" "}
                      <strong>{order.refundStatus || "Not Required"}</strong>
                    </span>
                  </div>
                )}

                {/* 6. Order Tracking Timeline */}
                {showTrack && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/50">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                      Order Tracking
                    </p>
                    {isCancelled ? (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                        This order was cancelled.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        {TRACKING_STEPS.map((stepLabel, stepIdx) => {
                          const completed = stepIdx <= currentStep;
                          const stepTimestamp =
                            stepIdx === 0 && order.createdAt
                              ? new Date(order.createdAt).toLocaleString()
                              : stepIdx === currentStep &&
                                  order.updatedAt &&
                                  order.updatedAt !== order.createdAt
                                ? new Date(order.updatedAt).toLocaleString()
                                : null;

                          return (
                            <div
                              key={stepLabel}
                              className={`p-3 rounded-xl border ${
                                completed
                                  ? "bg-white border-[#16A34A]/50"
                                  : "bg-slate-50 border-slate-200 opacity-60"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                    completed
                                      ? "bg-[#16A34A] text-white"
                                      : "bg-slate-200 text-slate-500"
                                  }`}
                                >
                                  {completed ? "✓" : stepIdx + 1}
                                </span>
                                <span className="text-xs font-semibold text-[#1E293B]">
                                  {stepLabel}
                                </span>
                              </div>
                              {stepTimestamp && (
                                <p className="text-[11px] text-slate-400 mt-1.5 pl-8">
                                  {stepTimestamp}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Expandable Order Details */}
                {showDetails && (
                  <div className="px-5 py-4 border-t border-slate-100 bg-[#F8FAFC] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Delivery Address
                      </p>
                      {order.address ? (
                        <p className="text-slate-600 leading-relaxed">
                          <strong className="text-[#1E293B]">
                            {order.address.firstName} {order.address.lastName}
                          </strong>
                          <br />
                          {order.address.street}, {order.address.city},{" "}
                          {order.address.state} {order.address.zipCode},{" "}
                          {order.address.country}
                          {order.address.phone ? ` • 📞 ${order.address.phone}` : ""}
                        </p>
                      ) : (
                        <p className="text-slate-500">Address not available</p>
                      )}
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Order Summary
                      </p>
                      <p className="text-slate-600">
                        Placed on:{" "}
                        <strong className="text-[#1E293B]">
                          {new Date(order.createdAt).toLocaleString()}
                        </strong>
                      </p>
                      <p className="text-slate-600 mt-1">
                        Payment Method:{" "}
                        <strong className="text-[#1E293B]">
                          {order.paymentType}
                        </strong>{" "}
                        ({order.isPaid ? "Paid" : "Pending"})
                      </p>
                      <p className="text-slate-600 mt-1">
                        Total Paid:{" "}
                        <strong className="text-[#16A34A]">
                          {curr}
                          {order.amount}
                        </strong>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Cancel Order Confirmation Modal */}
      {cancelTargetOrder && (
        <div
          onClick={() => !cancelling && setCancelTargetOrder(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4"
        >
          <form
            onSubmit={handleConfirmCancel}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 text-[#1E293B]"
          >
            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-xl font-bold mb-3">
              !
            </div>
            <h2 className="text-xl font-bold">Cancel This Order?</h2>
            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
              Are you sure you want to cancel this order? This action cannot be
              undone.
            </p>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Reason for cancellation (optional)
              </label>
              <select
                value={
                  CANCELLATION_REASONS.includes(cancelReason)
                    ? cancelReason
                    : cancelReason
                    ? "Other"
                    : ""
                }
                onChange={(e) =>
                  setCancelReason(
                    e.target.value === "Other" ? "" : e.target.value
                  )
                }
                className="w-full border border-slate-200 rounded-xl bg-slate-50 px-3 py-2 text-sm outline-none focus:border-[#16A34A] mb-2"
              >
                <option value="">Select a reason...</option>
                {CANCELLATION_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <textarea
                rows={2}
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Add details or custom reason..."
                className="w-full border border-slate-200 rounded-xl bg-slate-50 px-3 py-2 text-sm outline-none focus:bg-white focus:border-[#16A34A]"
              />
            </div>

            <div className="mt-5 flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={cancelling}
                onClick={() => setCancelTargetOrder(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#15803d] text-sm font-semibold cursor-pointer transition"
              >
                Keep My Order
              </button>
              <button
                type="submit"
                disabled={cancelling}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer transition"
              >
                {cancelling ? "Cancelling..." : "Yes, Cancel Order"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
