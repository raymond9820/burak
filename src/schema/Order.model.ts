// src/schema/Order.model.ts
import mongoose, { Schema } from "mongoose";
import { OrderStatus } from "../libs/types/enum/order.enum";

// 1) Schema: Order document tuzilishi va validatsiya qoidalari
const orderSchema = new Schema(
  {
    // 2) Buyurtmaning umumiy summasi (mahsulotlar + yetkazib berish)
    orderTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    // 3) Yetkazib berish narxi (service'da: amount < 100 ? 5 : 0)
    orderDelivery: {
      type: Number,
      required: true,
      min: 0,
    },

    // 4) Buyurtma holati, enum'dagi qiymatlardan biri bo'lishi shart
    orderStatus: {
      type: String,
      enum: OrderStatus,
      default: OrderStatus.PAUSED,
    },

    // 5) Buyurtmani bergan member (members collection'iga havola)
    memberId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Member",
    },
  },
  // 6) timestamps: createdAt/updatedAt avtomatik; collection: DB'dagi aniq nom
  { timestamps: true, collection: "orders" },
);

// 7) Model: service'da this.orderModel.create(...) shu orqali ishlaydi
export default mongoose.model("Order", orderSchema);
