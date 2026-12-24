import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { connectDB } from "./config/connectDB.js";
dotenv.config();
import userRoutes from "./routes/user.routes.js";
import sellerRoutes from "./routes/seller.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import addressRoutes from "./routes/address.routes.js";
import orderRoutes from "./routes/order.routes.js";
import deliveryRoutes from "./routes/delivery.routes.js";
import Order from "./models/order.model.js";
import DeliveryBoy from "./models/deliveryBoy.model.js";
import { isValidCoordinates } from "./utils/geo.js";

import { connectCloudinary } from "./config/cloudinary.js";

const app = express();
const server = http.createServer(app);

await connectCloudinary();

const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
];

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
  },
});

app.set("io", io);

// Parse cookie header string into key-value map
const parseCookies = (cookieHeader = "") => {
  const cookies = {};
  cookieHeader.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx > -1) {
      const key = part.slice(0, idx).trim();
      const val = decodeURIComponent(part.slice(idx + 1).trim());
      cookies[key] = val;
    }
  });
  return cookies;
};

// Authenticate Socket.IO connections via JWT cookies
io.use((socket, next) => {
  try {
    const cookies = parseCookies(socket.handshake.headers.cookie || "");
    if (cookies.sellerToken) {
      const decoded = jwt.verify(cookies.sellerToken, process.env.JWT_SECRET);
      if (decoded.email === process.env.SELLER_EMAIL) {
        socket.isSeller = true;
      }
    }
    if (cookies.deliveryToken) {
      const decoded = jwt.verify(cookies.deliveryToken, process.env.JWT_SECRET);
      if (decoded.deliveryBoyId) {
        socket.deliveryBoyId = decoded.deliveryBoyId;
      }
    }
    if (cookies.token) {
      const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);
      if (decoded.id) {
        socket.userId = decoded.id;
      }
    }

    if (!socket.isSeller && !socket.deliveryBoyId && !socket.userId) {
      return next(new Error("Unauthorized socket connection"));
    }
    next();
  } catch {
    next(new Error("Invalid socket authentication token"));
  }
});

io.on("connection", (socket) => {
  socket.on("joinOrderRoom", async (orderId, ack) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(orderId)) {
        if (ack) ack({ success: false, message: "Invalid order ID" });
        return;
      }
      const order = await Order.findById(orderId);
      if (!order) {
        if (ack) ack({ success: false, message: "Order not found" });
        return;
      }

      const isOwner =
        socket.userId && order.userId.toString() === socket.userId.toString();
      const isAssignedDelivery =
        socket.deliveryBoyId &&
        order.deliveryBoy &&
        order.deliveryBoy.toString() === socket.deliveryBoyId.toString();

      if (!socket.isSeller && !isOwner && !isAssignedDelivery) {
        if (ack) ack({ success: false, message: "Unauthorized access to order room" });
        return;
      }

      socket.join(`order:${order._id}`);
      if (ack) ack({ success: true });
    } catch {
      if (ack) ack({ success: false, message: "Failed to join order room" });
    }
  });

  socket.on("joinAdminRoom", (ack) => {
    if (!socket.isSeller) {
      if (ack) ack({ success: false, message: "Forbidden" });
      return;
    }
    socket.join("admin:orders");
    if (ack) ack({ success: true });
  });

  socket.on("deliveryLocationUpdate", async ({ orderId, latitude, longitude }, ack) => {
    try {
      if (!socket.deliveryBoyId) {
        if (ack) ack({ success: false, message: "Unauthorized" });
        return;
      }
      if (!mongoose.Types.ObjectId.isValid(orderId) || !isValidCoordinates(latitude, longitude)) {
        if (ack) ack({ success: false, message: "Invalid order or coordinates" });
        return;
      }

      const order = await Order.findById(orderId);
      if (
        !order ||
        !order.deliveryBoy ||
        order.deliveryBoy.toString() !== socket.deliveryBoyId.toString()
      ) {
        if (ack) ack({ success: false, message: "Not assigned to this order" });
        return;
      }
      if (order.status !== "Out for Delivery") {
        if (ack) ack({ success: false, message: "Order is not Out for Delivery" });
        return;
      }

      const now = new Date();
      order.deliveryBoyLocation = { latitude, longitude, updatedAt: now };
      await order.save();

      await DeliveryBoy.findByIdAndUpdate(socket.deliveryBoyId, {
        currentLocation: { latitude, longitude, updatedAt: now },
      });

      const payload = {
        orderId: order._id.toString(),
        latitude,
        longitude,
        updatedAt: now.toISOString(),
      };

      io.to(`order:${order._id}`).emit("deliveryLocationUpdated", payload);
      io.to("admin:orders").emit("deliveryLocationUpdated", payload);
      if (ack) ack({ success: true });
    } catch {
      if (ack) ack({ success: false, message: "Location update failed" });
    }
  });
});

//middlewares
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(cookieParser());
app.use(express.json());

// Api endpoints
app.use("/images", express.static("uploads"));
app.use("/api/user", userRoutes);
app.use("/api/seller", sellerRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/address", addressRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/delivery", deliveryRoutes);

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
} catch (error) {
  console.error("Failed to start server:", error);
  process.exit(1);
}
