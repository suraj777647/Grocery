import mongoose from "mongoose";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import Address from "../models/address.model.js";
import { isValidCoordinates } from "../utils/geo.js";

// Place order COD: /api/order/place
export const placeOrderCOD = async (req, res) => {
  try {
    const userId = req.user;
    const { items, address, deliveryLocation } = req.body;

    if (!address || !items || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Invalid order details", success: false });
    }

    let validatedLocation = undefined;
    if (deliveryLocation) {
      const { latitude, longitude } = deliveryLocation;
      if (latitude !== undefined && latitude !== null && longitude !== undefined && longitude !== null) {
        if (!isValidCoordinates(Number(latitude), Number(longitude))) {
          return res
            .status(400)
            .json({ message: "Invalid delivery coordinates", success: false });
        }
        validatedLocation = {
          latitude: Number(latitude),
          longitude: Number(longitude),
          formattedAddress: String(deliveryLocation.formattedAddress || "").trim(),
          houseNumber: String(deliveryLocation.houseNumber || "").trim(),
          apartment: String(deliveryLocation.apartment || "").trim(),
          landmark: String(deliveryLocation.landmark || "").trim(),
          deliveryInstructions: String(deliveryLocation.deliveryInstructions || "").trim(),
        };
      }
    }

    let addressSnapshot = undefined;
    if (mongoose.Types.ObjectId.isValid(address)) {
      const addrDoc = await Address.findById(address);
      if (addrDoc) {
        addressSnapshot = {
          firstName: addrDoc.firstName,
          lastName: addrDoc.lastName,
          email: addrDoc.email,
          street: addrDoc.street,
          city: addrDoc.city,
          state: addrDoc.state,
          zipCode: addrDoc.zipCode,
          country: addrDoc.country,
          phone: addrDoc.phone,
        };
      }
    }

    let amount = 0;
    const orderItems = [];
    for (const item of items) {
      let product = null;
      if (mongoose.Types.ObjectId.isValid(item.product)) {
        product = await Product.findById(item.product);
      }
      if (!product && item.name && item.offerPrice != null) {
        product = await Product.findOne({ name: item.name });
        if (!product) {
          product = await Product.create({
            name: item.name,
            category: item.category || "General",
            price: item.price ?? item.offerPrice,
            offerPrice: item.offerPrice,
            image: Array.isArray(item.image) ? item.image : [],
            description: Array.isArray(item.description) ? item.description : [],
          });
        }
      }

      if (!product) {
        return res
          .status(400)
          .json({ message: "Invalid product in cart", success: false });
      }
      amount += product.offerPrice * item.quantity;
      orderItems.push({
        product: product._id.toString(),
        quantity: item.quantity,
      });
    }

    amount += Math.floor((amount * 2) / 100); // 2% tax

    const newOrder = await Order.create({
      userId,
      items: orderItems,
      address,
      addressSnapshot,
      deliveryLocation: validatedLocation,
      amount,
      paymentType: "COD",
      isPaid: false,
      statusTimestamps: { placedAt: new Date() },
    });

    console.log("✅ Order Created:", newOrder);

    res
      .status(201)
      .json({ message: "Order placed successfully", success: true });
  } catch (error) {
    console.error("❌ COD order error:", error); // Logs error clearly
    res.status(500).json({ 
      message: error.message || "Internal Server Error",
      success: false,
      error: error.stack
    });
  }
};

// order details for individual user :/api/order/user
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user;
    const orders = await Order.find({
      userId,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .populate("deliveryBoy", "name phone vehicleNumber profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("❌ Get user orders error:", error);
    res.status(500).json({ message: error.message || "Internal Server Error" });
  }
};

// get all orders for admin :/api/order/all
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .populate("deliveryBoy", "name phone vehicleNumber profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("❌ Get all orders error:", error);
    res.status(500).json({ message: error.message || "Internal Server Error" });
  }
};

// cancel order by user: /api/order/cancel/:orderId
export const cancelOrder = async (req, res) => {
  try {
    const userId = req.user;
    const { orderId } = req.params;
    const { reason } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid order ID" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (order.userId.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized: You cannot cancel another user's order",
      });
    }

    const currentStatus = (order.status || "").toLowerCase();
    if (currentStatus === "cancelled") {
      return res
        .status(400)
        .json({ success: false, message: "Order is already cancelled" });
    }

    const cancellableStatuses = [
      "order placed",
      "pending",
      "confirmed",
      "processing",
    ];
    if (!cancellableStatuses.includes(currentStatus)) {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled once it is ${order.status}`,
      });
    }

    order.status = "Cancelled";
    order.cancelledAt = new Date();
    order.cancellationReason =
      typeof reason === "string" ? reason.trim() : "";

    if (order.paymentType !== "COD" && order.isPaid) {
      order.refundStatus = "Pending";
    } else {
      order.refundStatus = "Not Required";
    }

    await order.save();

    const io = req.app.get("io");
    if (io) {
      io.to(`order:${order._id}`).emit("trackingEnded", {
        orderId: order._id,
        status: order.status,
      });
      io.to("admin:orders").emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.error("❌ Cancel order error:", error);
    return res
      .status(500)
      .json({ success: false, message: error.message || "Internal Server Error" });
  }
};

// get single order tracking details: /api/order/track/:orderId
export const getOrderTracking = async (req, res) => {
  try {
    const userId = req.user;
    const { orderId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }

    const order = await Order.findById(orderId)
      .populate("items.product address")
      .populate("deliveryBoy", "name phone vehicleNumber profileImage");

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (order.userId.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized: You can only track your own orders",
      });
    }

    // Privacy: stop exposing live delivery boy coordinates once delivered or cancelled
    const orderObj = order.toObject();
    if (["Delivered", "Cancelled"].includes(orderObj.status)) {
      orderObj.deliveryBoyLocation = null;
    }

    return res.status(200).json({ success: true, order: orderObj });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};