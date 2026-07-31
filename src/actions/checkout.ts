"use server";

import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { Order } from "@/models/Order";
import { Customer } from "@/models/Customer";
import { nextOrderNumber } from "@/models/Counter";
import { checkoutSchema } from "@/lib/validators";
import { shippingFor } from "@/lib/utils";
import { hasCustomization } from "@/lib/types";
import {
  isMailConfigured,
  sendNewOrderNotification,
  sendOrderConfirmationEmail,
} from "@/lib/mailer";

export type PlaceOrderResult =
  | { ok: true; orderNumber: string }
  | { ok: false; error: string };

export async function placeOrder(input: unknown): Promise<PlaceOrderResult> {
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { ok: false, error: first?.message ?? "Please check your details." };
  }
  const data = parsed.data;

  try {
    await connectDB();

    const ids = data.items.map((i) => i.productId);
    const products = await Product.find({ _id: { $in: ids } }).lean();
    const byId = new Map(products.map((p) => [String(p._id), p]));

    const items = [];
    for (const line of data.items) {
      const product = byId.get(line.productId);
      if (!product) continue;
      if (!product.inStock) {
        return { ok: false, error: `“${product.name}” is no longer available.` };
      }
      const customization =
        line.customization && hasCustomization(line.customization)
          ? line.customization
          : null;
      items.push({
        product: product._id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0] ?? "",
        quantity: line.quantity,
        size: line.size ?? "",
        customization,
      });
    }
    if (items.length === 0) {
      return { ok: false, error: "Your cart items are no longer available." };
    }

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shippingFee = shippingFor(subtotal);
    const total = subtotal + shippingFee;
    const orderNumber = await nextOrderNumber();

    await Order.create({
      orderNumber,
      customer: {
        name: data.name,
        phone: data.phone,
        email: data.email ?? "",
        address: data.address,
        city: data.city,
      },
      items,
      subtotal,
      shippingFee,
      total,
      status: "pending",
      note: data.note ?? "",
    });

    await Customer.findOneAndUpdate(
      { phone: data.phone },
      {
        $set: {
          name: data.name,
          email: data.email ?? "",
          address: data.address,
          city: data.city,
        },
        $inc: { ordersCount: 1, totalSpent: total },
      },
      { upsert: true },
    );

    // Emails are best-effort: a mail failure must never fail a placed order.
    if (isMailConfigured()) {
      const emailPayload = {
        orderNumber,
        customer: {
          name: data.name,
          phone: data.phone,
          email: data.email ?? "",
          address: data.address,
          city: data.city,
        },
        items: items.map((i) => ({
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          size: i.size,
          customization: i.customization,
        })),
        subtotal,
        shippingFee,
        total,
        note: data.note ?? "",
      };
      if (emailPayload.customer.email) {
        try {
          await sendOrderConfirmationEmail(emailPayload);
        } catch (err) {
          console.error("Order confirmation email failed:", err);
        }
      }
      try {
        await sendNewOrderNotification(emailPayload);
      } catch (err) {
        console.error("New order notification failed:", err);
      }
    }

    return { ok: true, orderNumber };
  } catch (err) {
    console.error("placeOrder failed:", err);
    return {
      ok: false,
      error: "Something went wrong while placing your order. Please try again.",
    };
  }
}
