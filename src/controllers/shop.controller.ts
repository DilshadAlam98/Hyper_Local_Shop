
import { Response, Request } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { ShopService } from "../service/shop.service";
import { ApiResponse } from "../utils/apiResponse";
import { CreateShopDTO, UpdateShopDTO, UpdateShopLocationDTO } from "../interfaces/shop.dto";
import { ProductType } from "../utils/enum.utils";

export class ShopController {
    static async saveShopInfo(req: AuthRequest, res: Response): Promise<void> {
        const data: CreateShopDTO = req.body;
        await ShopService.saveShopInfo(data)
            .then((value) => ApiResponse.success("Shop saved successfully", value))
            .catch((error) => ApiResponse.error(error))
    }

    static async updateShopInfo(req: AuthRequest, res: Response): Promise<void> {
        const data: UpdateShopDTO = req.body;
        await ShopService.updateShop(data)
            .then((value) => ApiResponse.success("Shop saved successfuly", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async updateShopLocation(req: AuthRequest, res: Response): Promise<void> {
        const data: UpdateShopLocationDTO = req.body;
        await ShopService.updateShopLocation(data)
            .then((value) => ApiResponse.success("Location updated successfully", value))
            .catch((error) => ApiResponse.error(error))
    }

    static async getShopsOfUser(req: AuthRequest, res: Response): Promise<void> {
        const userId = req.user!.id;
        await ShopService.getShopsOfUser(userId)
            .then((value) => ApiResponse.success("Shop fetched successfully", value))
            .catch((e) => ApiResponse.error(e))

    }

    static async deleteShop(req: AuthRequest, res: Response): Promise<void> {

        const shopId = req.params.shopId;

        await ShopService.deleteShop(shopId)
            .then((value) => ApiResponse.success("Deleted successfully", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async changeShopStatus(req: AuthRequest, res: Response): Promise<void> {

        const { id, status } = req.body;

        await ShopService.changeShopStatus(id, status)
            .then((value) => ApiResponse.success(`Status change to ${value.status} successfuly`, value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getShopStatus(): Promise<void> {
        await ShopService.getShopStatus()
            .then((value) => ApiResponse.success("Shop status fethced", value))
            .catch((e) => ApiResponse.error(e))
    }

}