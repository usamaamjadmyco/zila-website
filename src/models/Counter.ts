import { Schema, model, models, type Model } from "mongoose";

interface CounterDoc {
  _id: string;
  seq: number;
}

const CounterSchema = new Schema<CounterDoc>({
  _id: { type: String, required: true },
  // Note: on an upserted $inc the default is not applied, so seq starts at 1.
  seq: { type: Number, default: 0 },
});

const Counter: Model<CounterDoc> =
  models.Counter ?? model<CounterDoc>("Counter", CounterSchema);

/** Atomically returns the next order number, e.g. "ZILA-1001". */
export async function nextOrderNumber(): Promise<string> {
  const doc = await Counter.findByIdAndUpdate(
    "orders",
    { $inc: { seq: 1 } },
    { returnDocument: "after", upsert: true },
  );
  return `ZILA-${1000 + doc.seq}`;
}
