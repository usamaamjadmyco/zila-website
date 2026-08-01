import { connectDB } from "./db";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { Customer } from "@/models/Customer";
import { serialize, type OrderStatus } from "./utils";
import type { CustomerDTO, OrderDTO, ProductDTO } from "./types";

export async function getDashboardStats() {
  await connectDB();
  const [totalOrders, pendingOrders, products, customers, revenueAgg] =
    await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ status: "pending" }),
      Product.countDocuments(),
      Customer.countDocuments(),
      Order.aggregate([
        { $match: { status: { $ne: "cancelled" } } },
        { $group: { _id: null, total: { $sum: "$total" } } },
      ]),
    ]);
  return {
    totalOrders,
    pendingOrders,
    products,
    customers,
    revenue: revenueAgg[0]?.total ?? 0,
  };
}

export async function getOrders(status?: OrderStatus): Promise<OrderDTO[]> {
  await connectDB();
  const filter = status ? { status } : {};
  const docs = await Order.find(filter).sort({ createdAt: -1 }).limit(200).lean();
  return serialize<OrderDTO[]>(docs);
}

export async function getOrderById(id: string): Promise<OrderDTO | null> {
  await connectDB();
  try {
    const doc = await Order.findById(id).lean();
    return doc ? serialize<OrderDTO>(doc) : null;
  } catch {
    return null; // invalid ObjectId
  }
}

export async function getAdminProducts(): Promise<ProductDTO[]> {
  await connectDB();
  const docs = await Product.find().sort({ sortOrder: 1, createdAt: -1 }).populate("category").lean();
  return serialize<ProductDTO[]>(docs);
}

export async function getAdminProductById(id: string): Promise<ProductDTO | null> {
  await connectDB();
  try {
    const doc = await Product.findById(id).lean();
    return doc ? serialize<ProductDTO>(doc) : null;
  } catch {
    return null;
  }
}

export async function getCustomers(): Promise<CustomerDTO[]> {
  await connectDB();
  const docs = await Customer.find().sort({ totalSpent: -1 }).limit(500).lean();
  return serialize<CustomerDTO[]>(docs);
}
