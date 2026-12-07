// src/schema/OrderItem.model.ts
import mongoose, { Schema } from "mongoose";

// 1) Schema: document tuzilishi va validatsiya qoidalari
const orderItemSchema = new Schema(
  {
    // 2) Nechta dona buyurtma qilingan (kamida 1)
    itemQuantity: {
      type: Number,
      required: true,
      min: 1,
    },

    // 3) Bitta donaning narxi (manfiy bo'lmaydi)
    itemPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    // 4) Item qaysi Order'ga tegishli (orders collection'iga havola)
    orderId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Order",
    },

    // 5) Item qaysi Product'ga tegishli (products collection'iga havola)
    productId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Product",
    },
  },
  // 6) timestamps: createdAt/updatedAt avtomatik; collection: DB'dagi aniq nom
  { timestamps: true, collection: "orderItems" },
);

// 7) Model: service'da this.orderItemModel.create(...) shu orqali ishlaydi
export default mongoose.model("OrderItem", orderItemSchema);
