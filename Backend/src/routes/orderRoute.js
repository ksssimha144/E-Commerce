import { Router } from "express";
import { createOrder, getUserOrders } from "../controllers/orderController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const orderRouter = Router();

orderRouter.post("/create", authMiddleware, createOrder);
orderRouter.get("/my-orders", authMiddleware, getUserOrders);

export default orderRouter;
