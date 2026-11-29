import {createProduct,readProduct,updateProduct,deleteProduct} from "../controllers/product.controller.js";
import express from "express"

const router = express.Router()

router.post("/create",createProduct)
router.get("/read",readProduct)
router.put("/update",updateProduct)
router.delete("/delete",deleteProduct)

export default router