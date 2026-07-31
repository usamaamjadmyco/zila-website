import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";
import { ORDER_STATUSES } from "@/lib/utils";

const MeasurementSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false },
);

const CustomizationSchema = new Schema(
  {
    measurements: { type: [MeasurementSchema], default: [] },
    instructions: String,
  },
  { _id: false },
);

const OrderItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", default: null },
    name: { type: String, required: true },
    slug: { type: String, default: "" },
    price: { type: Number, required: true },
    image: { type: String, default: "" },
    quantity: { type: Number, required: true, min: 1 },
    size: { type: String, default: "" },
    customization: { type: CustomizationSchema, default: null },
  },
  { _id: false },
);

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, default: "" },
      address: { type: String, required: true },
      city: { type: String, required: true },
    },
    items: { type: [OrderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, required: true },
    total: { type: Number, required: true },
    status: { type: String, enum: ORDER_STATUSES, default: "pending" },
    note: { type: String, default: "" },
  },
  { timestamps: true },
);

OrderSchema.index({ status: 1, createdAt: -1 });

export type OrderDoc = InferSchemaType<typeof OrderSchema>;

export const Order: Model<OrderDoc> =
  models.Order ?? model<OrderDoc>("Order", OrderSchema);
