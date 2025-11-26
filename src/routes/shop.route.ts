import { Router } from "express";
import { ShopService } from "../service/shop.service";
import { ShopController } from "../controllers/shop.controller";
import { shoRole } from "../middlewares/shop.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router()

router.use(authMiddleware);
router.use(shoRole);
router.post("/save-shop-info", ShopController.saveShopInfo);

router.post("/update-shop-info", ShopController.updateShopInfo);

router.post("/update-shop-location", ShopController.updateShopLocation),

    router.get('/get-shops', ShopController.getShopsOfUser);

router.delete("/delete-shop/:shopId", ShopController.deleteShop)

router.post("/change-status", ShopController.changeShopStatus);

router.get("/shop-status", ShopController.getShopStatus)


export default router;