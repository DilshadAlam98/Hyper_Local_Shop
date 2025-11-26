import { UserService } from "../service/user.service";
import { Request, Response } from "express";
import { ApiResponse } from "../utils/apiResponse";
import { AuthRequest } from "../middlewares/auth.middleware";
import { HelperUtils } from "../utils/helper";
import { TokenPayload } from "../interfaces/jwt.payload";
import { UserDTO } from "../interfaces/user.dto";
import { UserAddressDTO } from "../interfaces/user.addres.dto";
import { PaginationUtils } from "../utils/pagination.utils";
import { ShopService } from "../service/shop.service";
import "../utils/extension";
import { User } from "../models/users/user.model";




export default class UserController {
    static async registerUser(req: Request, res: Response): Promise<void> {
        const { mobile } = req.body;

        await UserService.registerUser(mobile)
            .then((value) => ApiResponse.success(`OTP sent to your mobile number ${value['mobile']}`, value))
            .catch((error) => ApiResponse.error(error))
    }

    static async verifyOTp(req: AuthRequest, res: Response): Promise<void> {
        const { otp, mobile, userId } = req.body;
        await UserService.verifyOTP(otp, mobile, userId)
            .then((value) => {
                const payload: TokenPayload = value;
                const token = HelperUtils.generateToken(payload)
                ApiResponse.success("OTP verified successfully", { token, ...value.toJSON() })
            })
            .catch((error) => ApiResponse.error(error));
    }

    static async updateLocation(req: AuthRequest, res: Response): Promise<void> {
        const { lat, long } = req.body;
        const userId = req.user!.id;
        await UserService.updateLatLong(lat, long, userId)
            .then((value) => ApiResponse.success("Update successfully", value))
            .catch((error) => ApiResponse.error(error))
    }

    static async updateUserProfile(req: AuthRequest, res: Response): Promise<void> {
        const userId = req.user!.id;
        const body: UserDTO = req.body;
        await UserService.updateUserProfile(body, userId)
            .then((value) => ApiResponse.success("User updated successfully", value))
            .catch((error) => ApiResponse.error(error));
    }

    static async getUser(req: AuthRequest, res: Response): Promise<void> {
        const userId = req.user!.id;

        await UserService.getUser(userId)
            .then((value) => ApiResponse.success("User fecthed successfully", value))
            .catch((error) => ApiResponse.error(error))
    }

    static async getAllUser(req: AuthRequest, res: Response): Promise<void> {
        await UserService.getAllUsers()
            .then((value) => ApiResponse.success("Users fetched successfully", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async logoutUser(req: AuthRequest, res: Response): Promise<void> {
        const authorization = req.headers.authorization!;
        const token = authorization.split(' ')[1]

        await UserService.logoutUser(token)
            .then((value) => ApiResponse.success("Logout successfully", value))
            .catch((error) => ApiResponse.error(res, error))
    }


    static async saveAddress(req: AuthRequest, res: Response): Promise<void> {
        const body: UserAddressDTO = req.body;
        const userId = req.user!.id;
        await UserService.saveAddress(body, userId)
            .then((value) => ApiResponse.success("Address saved successfully", value))
            .catch((error) => ApiResponse.error(error))
    }

    static async updateAddress(req: AuthRequest, res: Response): Promise<void> {

        const body: UserAddressDTO = req.body;
        await UserService.updateAddress(body)
            .then((value) => ApiResponse.success("Updated successfully.", value))
            .catch((error) => ApiResponse.error(res, error))
    }

    static async getAllAddress(req: AuthRequest, res: Response): Promise<void> {


        const pageination = PaginationUtils.getPagination(req.query)
        await UserService.getAllAddress(pageination.offset, pageination.limit)
            .then((value) => ApiResponse.success("Address fetched successfully", value))
            .catch((error) => ApiResponse.error(error))
    }

    static async deleteUserAddress(req: AuthRequest, res: Response): Promise<void> {
        const id = req.params.id;
        await UserService.deleteUserAddress(id)
            .then((value) => ApiResponse.success("Address deleted successfully", value))
            .catch((e) => ApiResponse.error(e));
    }

    static async markAsDefaultAddress(req: AuthRequest, res: Response): Promise<void> {
        const { userId, id } = req.body;
        await UserService.markAddressAsDefault(id, userId)
            .then((value) => ApiResponse.success("Default address saved successfully", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getUserStatus(): Promise<void> {
        await ShopService.getShopStatus()

            .then((value) => ApiResponse.success("User Status fetched", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getAddressType(): Promise<void> {
        await UserService.getAddressType()
            .then((value) => ApiResponse.success("Address type fetched", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async changeDeliveryAddressType(req: AuthRequest, res: Response): Promise<void> {
        const { id, addressType } = req.body;
        await UserService.changeDelieryAddressType(id, addressType)
            .then((value) => ApiResponse.success(`Address type change to ${value.addressType.capitalizeWords()}`, value))
            .catch((e) => ApiResponse.error(e))
    }

    static async isProfileCompleted(req: AuthRequest, res: Response): Promise<void> {
        const userId = req.user!.id;
        const role = req.user!.role

        await UserService.isProfileCompleted(userId, role)
            .then((value) => ApiResponse.success("Success", value))
            .catch((e) => ApiResponse.error(e))
    }


}