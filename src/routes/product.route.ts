import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { ProductController } from "../controllers/product.controller";
import { shoRole } from "../middlewares/shop.middleware";

const router = Router();

router.use(authMiddleware);
router.get("/product-types", shoRole, ProductController.getAllProductType);
router.get("/category-types", shoRole, ProductController.getAllCategoryByProduct);
router.post("/add-products", shoRole, ProductController.addProduct);

router.get("/all-products", ProductController.getAllProducts)
router.get("/get-products/:shopId", shoRole, ProductController.getAllProductByShopId)

router.get("/get-productsById/:id", ProductController.getProductByProductId);
router.delete("/delete-product/:id", shoRole, ProductController.deleteProductById)
router.put('/update-product/:id', ProductController.updateProductById);




export default router;