import { Router } from "express";
import {
  CGetAllProducts,
  CGetProductById,
  CCreateProduct,
  CUpdateProduct,
  CDeleteProduct,
} from "../controllers/product.controller.js";

const router = Router();

router.get("/", CGetAllProducts);
router.get("/:id", CGetProductById);
router.post("/", CCreateProduct);
router.put("/:id", CUpdateProduct);
router.delete("/:id", CDeleteProduct);

export default router;
