import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

const SettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    images: { type: [String], default: [] },
  },
  { timestamps: true },
);

export type SettingDoc = InferSchemaType<typeof SettingSchema>;

export const Setting: Model<SettingDoc> =
  models.Setting ?? model<SettingDoc>("Setting", SettingSchema);
