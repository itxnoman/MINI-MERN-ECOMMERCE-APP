import express from "express";
import Order from "../models/orderModel.js";

const router = express.Router();

// ✅ Get all orders (Admin)
router.get("/admin/orders", async (req, res) => {
  try {
    const orders = await Order.find().populate("orderItems.product");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// ✅ Update order status (Admin)
router.put("/admin/orders/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status || order.status;
    await order.save();

    res.json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: "Failed to update order status" });
  }
});

export default router;
