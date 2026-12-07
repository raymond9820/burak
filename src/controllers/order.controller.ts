import { T } from "../libs/types/common";
import Errors, { HttpCode } from "../libs/types/Errors";
import { Extendedrequest } from "../libs/types/member";
import { Response } from "express";
import OrderService from "../models/order.service";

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

export default orderControlller;
