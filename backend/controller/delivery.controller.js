import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import DeliveryBoy from "../models/deliveryBoy.model.js";
import Order from "../models/order.model.js";
import { isValidCoordinates } from "../utils/geo.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// POST /api/delivery/register
export const registerDeliveryBoy = async (req, res) => {
  try {
    const { name, email, password, phone, vehicleNumber } = req.body;
    if (!name || !email || !password || !phone) {
      return res
        .status(400)
        .json({ success: false, message: "Name, email, password, and phone are required" });
    }

    const existing = await DeliveryBoy.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "Delivery partner already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const deliveryBoy = await DeliveryBoy.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      phone,
      vehicleNumber: vehicleNumber || "",
    });

    const token = jwt.sign(
      { deliveryBoyId: deliveryBoy._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("deliveryToken", token, cookieOptions);
    return res.status(201).json({
      success: true,
      message: "Delivery partner registered",
      deliveryBoy: {
        _id: deliveryBoy._id,
        name: deliveryBoy.name,
        email: deliveryBoy.email,
        phone: deliveryBoy.phone,
        vehicleNumber: deliveryBoy.vehicleNumber,
      },
    });
  } catch (error) {
    console.error("Error in registerDeliveryBoy:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// POST /api/delivery/login
export const loginDeliveryBoy = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const deliveryBoy = await DeliveryBoy.findOne({ email: email.toLowerCase() });
    if (!deliveryBoy) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, deliveryBoy.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { deliveryBoyId: deliveryBoy._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("deliveryToken", token, cookieOptions);
    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      deliveryBoy: {
        _id: deliveryBoy._id,
        name: deliveryBoy.name,
        email: deliveryBoy.email,
        phone: deliveryBoy.phone,
        vehicleNumber: deliveryBoy.vehicleNumber,
      },
    });
  } catch (error) {
    console.error("Error in loginDeliveryBoy:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// GET /api/delivery/is-auth
export const checkDeliveryAuth = async (req, res) => {
  try {
    const deliveryBoy = await DeliveryBoy.findById(req.deliveryBoy).select("-password");
    if (!deliveryBoy) {
      return res.status(404).json({ success: false, message: "Delivery partner not found" });
    }
    return res.status(200).json({ success: true, deliveryBoy });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// GET /api/delivery/logout
export const logoutDeliveryBoy = async (req, res) => {
  res.clearCookie("deliveryToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  return res.status(200).json({ success: true, message: "Logged out" });
};

// GET /api/delivery/orders (assigned to logged-in delivery boy)
export const getAssignedOrders = async (req, res) => {
  try {
    const orders = await Order.find({ deliveryBoy: req.deliveryBoy })
      .populate("items.product address")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/delivery/orders/:orderId/start
export const startDelivery = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (!order.deliveryBoy || order.deliveryBoy.toString() !== req.deliveryBoy.toString()) {
      return res.status(403).json({ success: false, message: "Not assigned to this order" });
    }

    if (["Cancelled", "Delivered"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot start delivery for ${order.status} order`,
      });
    }

    order.status = "Out for Delivery";
    order.statusTimestamps = order.statusTimestamps || {};
    if (!order.statusTimestamps.confirmedAt) {
      order.statusTimestamps.confirmedAt = new Date();
    }
    if (!order.statusTimestamps.preparingAt) {
      order.statusTimestamps.preparingAt = new Date();
    }
    order.statusTimestamps.outForDeliveryAt = new Date();
    await order.save();

    const io = req.app.get("io");
    if (io) {
      io.to(`order:${order._id}`).emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
        statusTimestamps: order.statusTimestamps,
      });
      io.to("admin:orders").emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Delivery started",
      order,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/delivery/orders/:orderId/location
export const updateDeliveryLocation = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { latitude, longitude } = req.body;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }
    if (!isValidCoordinates(latitude, longitude)) {
      return res.status(400).json({ success: false, message: "Invalid GPS coordinates" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    if (!order.deliveryBoy || order.deliveryBoy.toString() !== req.deliveryBoy.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }
    if (order.status !== "Out for Delivery") {
      return res.status(400).json({
        success: false,
        message: "Location sharing is only permitted while Out for Delivery",
      });
    }

    const now = new Date();
    order.deliveryBoyLocation = { latitude, longitude, updatedAt: now };
    await order.save();

    await DeliveryBoy.findByIdAndUpdate(req.deliveryBoy, {
      currentLocation: { latitude, longitude, updatedAt: now },
    });

    const payload = {
      orderId: order._id.toString(),
      latitude,
      longitude,
      updatedAt: now.toISOString(),
    };

    const io = req.app.get("io");
    if (io) {
      io.to(`order:${order._id}`).emit("deliveryLocationUpdated", payload);
      io.to("admin:orders").emit("deliveryLocationUpdated", payload);
    }

    return res.status(200).json({ success: true, location: payload });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/delivery/orders/:orderId/complete
export const completeDelivery = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    if (!order.deliveryBoy || order.deliveryBoy.toString() !== req.deliveryBoy.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }
    if (order.status === "Cancelled") {
      return res.status(400).json({ success: false, message: "Order is cancelled" });
    }

    order.status = "Delivered";
    order.isPaid = true;
    order.statusTimestamps = order.statusTimestamps || {};
    order.statusTimestamps.deliveredAt = new Date();
    order.deliveryBoyLocation = { latitude: null, longitude: null, updatedAt: null };
    await order.save();

    const io = req.app.get("io");
    if (io) {
      io.to(`order:${order._id}`).emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
        statusTimestamps: order.statusTimestamps,
      });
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
      message: "Order marked as Delivered",
      order,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/delivery/boys (Admin)
export const listDeliveryBoys = async (req, res) => {
  try {
    const deliveryBoys = await DeliveryBoy.find({})
      .select("-password")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, deliveryBoys });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/delivery/assign (Admin)
export const assignDeliveryBoy = async (req, res) => {
  try {
    const { orderId, deliveryBoyId } = req.body;
    if (
      !mongoose.Types.ObjectId.isValid(orderId) ||
      !mongoose.Types.ObjectId.isValid(deliveryBoyId)
    ) {
      return res.status(400).json({ success: false, message: "Invalid IDs" });
    }

    const [order, deliveryBoy] = await Promise.all([
      Order.findById(orderId),
      DeliveryBoy.findById(deliveryBoyId).select("-password"),
    ]);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    if (!deliveryBoy) {
      return res.status(404).json({ success: false, message: "Delivery boy not found" });
    }
    if (["Delivered", "Cancelled"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot assign delivery boy to ${order.status} order`,
      });
    }

    order.deliveryBoy = deliveryBoy._id;
    if (order.status === "Order Placed" || order.status === "Pending") {
      order.status = "Order Confirmed";
    }
    order.statusTimestamps = order.statusTimestamps || {};
    if (!order.statusTimestamps.confirmedAt) {
      order.statusTimestamps.confirmedAt = new Date();
    }
    await order.save();

    const io = req.app.get("io");
    if (io) {
      io.to(`order:${order._id}`).emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
        statusTimestamps: order.statusTimestamps,
        deliveryBoy,
      });
      io.to("admin:orders").emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
        deliveryBoy,
      });
    }

    return res.status(200).json({
      success: true,
      message: `Assigned to ${deliveryBoy.name}`,
      order,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
