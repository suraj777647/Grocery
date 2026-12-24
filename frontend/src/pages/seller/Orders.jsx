import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../../context/AppContext";
import LiveMap from "../../components/LiveMap";
import { createSocket } from "../../utils/socket";
import toast from "react-hot-toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [deliveryBoys, setDeliveryBoys] = useState([]);
  const [selectedBoyByOrder, setSelectedBoyByOrder] = useState({});
  const { axios, currency } = useContext(AppContext);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/seller");
      if (data.success) {
        setOrders(data.orders || []);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchDeliveryBoys = async () => {
    try {
      const { data } = await axios.get("/api/delivery/boys");
      if (data.success) {
        setDeliveryBoys(data.deliveryBoys || []);
      }
    } catch {
      // Non-blocking if no delivery boys registered yet
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchDeliveryBoys();

    const socket = createSocket();
    socket.on("connect", () => {
      socket.emit("joinAdminRoom");
    });

    socket.on("deliveryLocationUpdated", (payload) => {
      setOrders((prev) =>
        prev.map((o) =>
          o._id === payload.orderId
            ? {
                ...o,
                deliveryBoyLocation: {
                  latitude: payload.latitude,
                  longitude: payload.longitude,
                  updatedAt: payload.updatedAt,
                },
              }
            : o
        )
      );
    });

    socket.on("orderStatusUpdated", () => {
      fetchOrders();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleAssign = async (orderId) => {
    const deliveryBoyId = selectedBoyByOrder[orderId];
    if (!deliveryBoyId) {
      return toast.error("Please select a delivery partner");
    }
    try {
      const { data } = await axios.post("/api/delivery/assign", {
        orderId,
        deliveryBoyId,
      });
      if (data.success) {
        toast.success(data.message);
        fetchOrders();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const activeMarkers = useMemo(() => {
    return orders
      .filter(
        (o) =>
          o.status === "Out for Delivery" &&
          typeof o.deliveryBoyLocation?.latitude === "number"
      )
      .map((o) => ({
        id: o._id,
        latitude: o.deliveryBoyLocation.latitude,
        longitude: o.deliveryBoyLocation.longitude,
        label: `Order #${o._id.slice(-6).toUpperCase()} • ${
          o.deliveryBoy?.name || "Delivery Partner"
        }`,
      }));
  }, [orders]);

  return (
    <div className="md:p-8 p-4 space-y-6 flex-1 bg-[#F8FAFC]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-[#1E293B]">
            Admin Orders &amp; Live Fleet
          </h2>
          <p className="text-xs text-slate-500">
            Assign delivery partners, monitor active GPS locations, and manage
            orders.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803d] text-xs font-semibold">
          {activeMarkers.length} Active Live{" "}
          {activeMarkers.length === 1 ? "Delivery" : "Deliveries"}
        </span>
      </div>

      {/* Live Fleet Map when active deliveries are sharing GPS */}
      {activeMarkers.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Active Delivery Locations
          </p>
          <LiveMap extraMarkers={activeMarkers} heightClass="h-64" />
        </div>
      )}

      <div className="space-y-4">
        {orders.map((order, index) => {
          const addr = order.addressSnapshot || order.address;
          const canAssign = !["Delivered", "Cancelled"].includes(order.status);

          return (
            <div
              key={order._id || index}
              className="flex flex-col lg:grid lg:grid-cols-[2fr_1.3fr_0.7fr_1.4fr] lg:items-center gap-5 p-5 max-w-6xl rounded-2xl border border-slate-200 bg-white shadow-xs text-slate-700"
            >
              <div className="flex gap-4 items-center">
                <img
                  className="w-14 h-14 object-contain bg-slate-50 rounded-xl p-1.5 border border-slate-100 shrink-0"
                  src={`${order.items?.[0]?.product?.image?.[0] || ""}`}
                  alt="Product"
                />
                <div className="space-y-1">
                  <p className="font-mono text-xs text-slate-400">
                    #{order._id?.slice(-8).toUpperCase()}
                  </p>
                  {order.items.map((item, idx) => (
                    <p key={idx} className="font-semibold text-sm text-[#1E293B]">
                      {item.product?.name || "Product"}{" "}
                      <span
                        className={`text-[#16A34A] ${
                          item.quantity < 2 && "hidden"
                        }`}
                      >
                        × {item.quantity}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="text-xs space-y-1">
                {addr && (
                  <>
                    <p className="font-semibold text-[#1E293B]">
                      {addr.firstName} {addr.lastName}
                    </p>
                    <p className="text-slate-500">
                      {addr.street}, {addr.city}, {addr.state}, {addr.country}
                    </p>
                  </>
                )}
                {order.deliveryLocation?.formattedAddress && (
                  <p className="text-[#16A34A] line-clamp-2">
                    📍 {order.deliveryLocation.formattedAddress}
                  </p>
                )}
              </div>

              <p className="font-bold text-base text-[#16A34A]">
                {currency || "₹"}
                {order.amount}
              </p>

              <div className="flex flex-col text-xs gap-1.5">
                <p>
                  Method: <strong>{order.paymentType}</strong> (
                  {order.isPaid ? "Paid" : "Pending"})
                </p>
                <p>
                  Date:{" "}
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : order.orderDate}
                </p>
                <p
                  className={`font-semibold ${
                    order.status === "Cancelled"
                      ? "text-red-600"
                      : "text-[#16A34A]"
                  }`}
                >
                  Status: {order.status}
                </p>

                {order.deliveryBoy && (
                  <p className="text-slate-600">
                    Partner: <strong>{order.deliveryBoy.name}</strong> (
                    {order.deliveryBoy.phone})
                  </p>
                )}

                {canAssign && (
                  <div className="flex items-center gap-2 mt-1">
                    <select
                      value={
                        selectedBoyByOrder[order._id] ??
                        order.deliveryBoy?._id ??
                        ""
                      }
                      onChange={(e) =>
                        setSelectedBoyByOrder((prev) => ({
                          ...prev,
                          [order._id]: e.target.value,
                        }))
                      }
                      className="flex-1 border border-slate-200 rounded-lg px-2 py-1.5 bg-slate-50 text-xs outline-none focus:border-[#16A34A]"
                    >
                      <option value="">Select delivery boy...</option>
                      {deliveryBoys.map((boy) => (
                        <option key={boy._id} value={boy._id}>
                          {boy.name} ({boy.phone})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleAssign(order._id)}
                      className="px-3 py-1.5 rounded-lg bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold cursor-pointer"
                    >
                      Assign
                    </button>
                  </div>
                )}

                {order.status === "Cancelled" && (
                  <div className="mt-1 text-xs text-red-600 space-y-0.5">
                    {order.cancelledAt && (
                      <p>
                        Cancelled: {new Date(order.cancelledAt).toLocaleString()}
                      </p>
                    )}
                    {order.cancellationReason && (
                      <p>Reason: {order.cancellationReason}</p>
                    )}
                    <p className="text-slate-600">
                      Refund: {order.refundStatus || "Not Required"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
