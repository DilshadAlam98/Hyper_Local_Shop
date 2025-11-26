
import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { DeviceInfoService } from "../service/device_info.service";
import { ApiResponse } from "../utils/apiResponse";
import { FcmService } from "../service/fcm.service";

export class CommonController {


    static async saveDeviceInfo(req: AuthRequest, res: Response): Promise<void> {
        const body = req.body;
        await DeviceInfoService.saveDeviceInfo(body)
            .then((value) => ApiResponse.success("Devie Infomration saved successfully", value))
            .catch((e) => ApiResponse.error(e));
    }

    static async getUserAllDevice(req: AuthRequest, res: Response): Promise<void> {
        await DeviceInfoService.getUserAllDevice(req.user!.id)
            .then((value) => ApiResponse.success("User devices fetched successfully", value))
            .catch((e) => ApiResponse.error(e))
    }
    static async getDevicesByRole(req: AuthRequest, res: Response): Promise<void> {
        await DeviceInfoService.getDevicesByRole(req.user!.id, req.user!.role)
            .then((value) => ApiResponse.success(`Fetched devices by role ${value[0].role}`, value))
            .catch((e) => ApiResponse.error(e))
    }


    static async getDevicesByShopId(req: AuthRequest, res: Response): Promise<void> {
        const shop_id = req.params.id;
        await DeviceInfoService.getDevicesByShopId(shop_id)
            .then((value) => ApiResponse.success("Shop user all devices fetched", value))
    }

    static async getTokensByUserId(req: AuthRequest, res: Response): Promise<void> {
        const user_id = req.user!.id;
        await FcmService.getTokensByUserId(user_id)
            .then((value) => ApiResponse.success(`Token fetched by the user id ${user_id}`, value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getTokensByShopId(req: AuthRequest, res: Response): Promise<void> {
        const shop_id = req.params.id;
        await FcmService.getTokensByShopId(shop_id)
            .then((value) => ApiResponse.success(`Token fetched by shop id ${shop_id}`, value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getTokenByRole(req: AuthRequest, res: Response): Promise<void> {
        const role = req.user!.role;
        const user_id = req.user!.id;
        await FcmService.getTokenByRole(user_id, role)
            .then((value) => ApiResponse.success(`Token fetched for the role ${role}`, value))
            .catch((e) => ApiResponse.error(e))
    }

}