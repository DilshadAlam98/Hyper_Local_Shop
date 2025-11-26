import { Router } from "express";
import { OrderController } from "../controllers/order.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { userRole } from "../middlewares/order.middleware";
const router = Router();


router.use(authMiddleware)
router.use(userRole)
router.post("/place-order", OrderController.orderProduct)
router.get('/get-orders', OrderController.getOrder)

router.put('/change-order-status', OrderController.changeOrderStatus);

router.put('/change-address', OrderController.changeDeliveryAddress);
router.post('/return-order', OrderController.returnOrder);

export default router;