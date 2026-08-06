import express from 'express';
import { createProducts, deleteProduct,getAllProducts,getSingleProduct,updateProduct } from '../controller/productController.js';
const router=express.Router()

router.get("/products",getAllProducts)
router.get("/product",getAllProducts)

router.post("/products",createProducts)
router.post("/product",createProducts)

router.put("/product/:id",updateProduct)
router.delete("/product/:id",deleteProduct)
router.get("/product/:id",getSingleProduct)

export default router;
