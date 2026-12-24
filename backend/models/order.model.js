import mongoose from "mongoose";
const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, ref: "User" },
    items: [
      {
        product: { type: String, required: true, ref: "Product" },
        quantity: { type: Number, required: true },
      },
    ],
    amount: { type: Number, required: true },
    address: { type: String, required: true, ref: "Address" },
    status: { type: String, default: "Order Placed" },
    paymentType: { type: String, required: true },
    isPaid: { type: Boolean, required: true, default: false },
    cancelledAt: { type: Date, default: null },
    cancellationReason: { type: String, default: "" },
    refundStatus: {
      type: String,
      enum: ["Not Required", "Pending", "Refunded", "Failed"],
      default: "Not Required",
    },
    deliveryLocation: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null },
      formattedAddress: { type: String, default: "" },
      houseNumber: { type: String, default: "" },
      apartment: { type: String, default: "" },
      landmark: { type: String, default: "" },
      deliveryInstructions: { type: String, default: "" },
    },
    addressSnapshot: {
      firstName: String,
      lastName: String,
      email: String,
      street: String,
      city: String,
      state: String,
      zipCode: Number,
      country: String,
      phone: String,
    },
    deliveryBoy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DeliveryBoy",
      default: null,
    },
    deliveryBoyLocation: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null },
      updatedAt: { type: Date, default: null },
    },
    statusTimestamps: {
      placedAt: { type: Date, default: Date.now },
      confirmedAt: { type: Date, default: null },
      preparingAt: { type: Date, default: null },
      outForDeliveryAt: { type: Date, default: null },
      deliveredAt: { type: Date, default: null },
    },
  },
  { timestamps: true }
);
const Order = mongoose.model("Order", orderSchema);
export default Order;
