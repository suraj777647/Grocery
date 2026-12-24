import express from "express";
import authUser from "../middlewares/authUser.js";
import {
  cancelOrder,
  getAllOrders,
  getOrderTracking,
  getUserOrders,
  placeOrderCOD,
} from "../controller/order.controller.js";
import { authSeller } from "../middlewares/authSeller.js";

const router = express.Router();
router.post("/cod", authUser, placeOrderCOD);
router.get("/user", authUser, getUserOrders);
router.get("/seller", authSeller, getAllOrders);
router.get("/track/:orderId", authUser, getOrderTracking);
router.post("/cancel/:orderId", authUser, cancelOrder);

export default router;
