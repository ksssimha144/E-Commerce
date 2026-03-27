import { OrderModel } from "../models/orderModel.js";
import { CartModel } from "../models/cartModel.js";

export const createOrder = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { items, shippingInfo, pricing } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "No items in order" });
    }

    const orderItems = items.map(item => ({
      ...item,
      product: item.product || item._id
    }));

    const newOrder = await OrderModel.create({
      user: userId,
      items: orderItems,
      shippingInfo,
      pricing,
      status: "confirmed",
    });

    // Clear cart after successful order creation
    await CartModel.findOneAndUpdate(
      { user: userId },
      { items: [] }
    );

    res.status(201).json({ success: true, order: newOrder, message: "Order placed successfully" });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ error: "Failed to place order" });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await OrderModel.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Fetch orders error:", error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};
