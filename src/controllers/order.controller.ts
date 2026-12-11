import { T } from "../libs/types/common";
import Errors, { HttpCode } from "../libs/types/Errors";
import { Extendedrequest } from "../libs/types/member";
import { Response } from "express";
import OrderService from "../models/order.service";
import memberController from "./member.controller";
import { Order, OrderInquiry, OrderUpdateInput } from "../libs/types/order";
import { OrderStatus } from "../libs/types/enum/order.enum";

const orderService = new OrderService();
const orderControlller: T = {};

orderControlller.createOrder = async (req: Extendedrequest, res: Response) => {
  try {
    console.log("controller body:", JSON.stringify(req.body));
    const result = await orderService.createOrder(req.member, req.body);

    res.status(HttpCode.CREATED).json({ result });
  } catch (err) {
    console.log("Error in createOrder controller:", err);

    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standard);
  }
};
orderControlller.getMyOrders = async (req: Extendedrequest, res: Response) => {
  try {
    console.log("getMyOrders");
    const { page, limit, orderStatus } = req.query;
    const inquiry: OrderInquiry = {
      page: Number(page),
      limit: Number(limit),
      orderStatus: orderStatus as OrderStatus,
    };
    console.log("inquiry:", inquiry);
    const result = await orderService.getMyOrders(req.member, inquiry);

    res.status(HttpCode.CREATED).json(result);
  } catch (err) {
    console.log("Error in getMyOrder:", err);

    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standard);
  }
};

orderControlller.updateOrder = async (req: Extendedrequest, res: Response) => {
  try {
    console.log("updateOrder");
    const input: OrderUpdateInput = req.body;
    const result = await orderService.updateOrder(req.member, input);

    res.status(HttpCode.CREATED).json({ result });
  } catch (err) {
    console.log("Error udateOrder:", err);

    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standard);
  }
};

export default orderControlller;
