import { Router } from "express";
import productController from "../controllers/product.controller.js";
import {
  validateCreateProduct,
  validateUpdateProduct,
} from "../middlewares/product.middleware.js";

const router = Router();

// GET /api/products -> listar con filtros
router.get("/", productController.index);

// GET /api/products/search -> búsqueda por texto (debe ir antes de /:id para evitar conflictos)
router.get("/search", productController.search);

// GET /api/products/:id -> detalle
router.get("/:id", productController.show);

// POST /api/products -> validar y crear
router.post("/", validateCreateProduct, productController.store);

// PUT /api/products/:id -> validar y actualizar
router.put("/:id", validateUpdateProduct, productController.update);

// DELETE /api/products/:id -> eliminar (soft delete)
router.delete("/:id", productController.destroy);

export default router;
