import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validateBody } from "../utils/helper";
import { DeviceInfoSchema } from "../schema/user/device_info.schema";
import { CommonController } from "../controllers/common.controller";

const router = Router();


router.use(authMiddleware)
/// Devices and FCM Token-------------
router.post('/save-device-info', validateBody(DeviceInfoSchema), CommonController.saveDeviceInfo);
router.get('/get-user-device-info', CommonController.getUserAllDevice)
router.get('/get-devices-role', CommonController.getDevicesByRole)
router.get('/get-devices-shop/:id', CommonController.getDevicesByShopId)
router.get('/get-fcm-token-by-role', CommonController.getTokenByRole)
router.get("/get-fcm-token-by-shop-id/:id", CommonController.getTokensByShopId)
router.get("/get-fcm-token-by-user-id", CommonController.getTokensByUserId)
export default router;