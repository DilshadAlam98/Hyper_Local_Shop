
import { Router } from "express";
import UserController from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { userRole } from "../middlewares/order.middleware";

const router = Router();


router.post('/register', UserController.registerUser);
router.post('/verify-otp', UserController.verifyOTp);
router.use(authMiddleware);
router.post("/update-location", UserController.updateLocation)
router.post("/update-profile", UserController.updateUserProfile)
router.post("/logout", UserController.logoutUser),
    router.get('/get-all-users', UserController.getAllUser)
router.get("/get-user", UserController.getUser);
router.get("/user-status", UserController.getUserStatus)
router.get("/is-profile-completed", UserController.isProfileCompleted);

router.use(userRole);
router.post('/save-address', authMiddleware, UserController.saveAddress);
router.post("/update-address", authMiddleware, UserController.updateAddress)
router.get('/get-all-address', authMiddleware, UserController.getAllAddress);
router.delete("/delete-address/:id", authMiddleware, UserController.deleteUserAddress);
router.post('/mark-default-address', authMiddleware, UserController.markAsDefaultAddress);
router.get("/get-address-type", UserController.getAddressType)
router.put('/change-delivery-address-type', UserController.changeDeliveryAddressType)

export default router;