import express from "express";
import authDelivery from "../middlewares/authDelivery.js";
import { authSeller } from "../middlewares/authSeller.js";
import {
  assignDeliveryBoy,
  checkDeliveryAuth,
  completeDelivery,
  getAssignedOrders,
  listDeliveryBoys,
  loginDeliveryBoy,
  logoutDeliveryBoy,
  registerDeliveryBoy,
  startDelivery,
  updateDeliveryLocation,
} from "../controller/delivery.controller.js";

const router = express.Router();

// Delivery partner auth
router.post("/register", registerDeliveryBoy);
router.post("/login", loginDeliveryBoy);
router.get("/is-auth", authDelivery, checkDeliveryAuth);
router.get("/logout", authDelivery, logoutDeliveryBoy);

// Delivery partner order workflow
router.get("/orders", authDelivery, getAssignedOrders);
router.post("/orders/:orderId/start", authDelivery, startDelivery);
router.post("/orders/:orderId/location", authDelivery, updateDeliveryLocation);
router.post("/orders/:orderId/complete", authDelivery, completeDelivery);

// Admin delivery management
router.get("/boys", authSeller, listDeliveryBoys);
router.post("/assign", authSeller, assignDeliveryBoy);

export default router;
