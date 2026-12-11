//One step from  request frontend to backend
//router => URL => controller => service => model => database.

import express from "express";
const router = express.Router();
import memberController from "./controllers/member.controller";
import { verify } from "jsonwebtoken";
import makeUploader from "./libs/utils/uploader";
import productController from "./controllers/product.controller";
import orderControlller from "./controllers/order.controller";

// asnwer response Json format:
//member

(router.get("/member/restaurant", memberController.getRestaurant),
  router.post("/member/login", memberController.login));
router.post("/member/signup", memberController.signup);
router.post(
  "/member/logout",
  memberController.verifyAuth,
  memberController.logout,
);
router.get(
  "/member/detail",
  memberController.verifyAuth,
  memberController.getMemberDetail,
);

router.post(
  "/member/update",
  memberController.verifyAuth,
  makeUploader("members").single("memberImage"),
  memberController.updateMember,
);

router.get("/member/top-users", memberController.getTopUsers);

//Product
router.get("/product/all", productController.getProducts);
router.get(
  "/product/:id",
  memberController.retrieveAuth,
  productController.getProduct,
);

//Order
router.post(
  "/order/create",
  memberController.verifyAuth,
  orderControlller.createOrder,
);
router.get(
  "/order/all",
  memberController.verifyAuth,
  orderControlller.getMyOrders,
);

router.post(
  "/order/update",
  memberController.verifyAuth,
  orderControlller.updateOrder,
);

export default router;
