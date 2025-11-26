import { AppErrors } from "../errors/app.errors";
import { DeviceInfo } from "../models/users/device_info.model";
import { User } from "../models/users/user.model";

export class DeviceInfoService {



    static async saveDeviceInfo(body: any): Promise<DeviceInfo> {

        try {

            const user = await User.findOne({ where: { id: body.user_id } })

            if (!user) {
                throw new AppErrors("User not found")
            }



            const shopId = body.role === "shop" ? body.shop_id : null;

            const whereClause: any = {
                user_id: body.user_id,
                role: body.role,
                shop_id: shopId,
                "device_info.build_number": body.device_info.build_number
            };


            let fcm = await DeviceInfo.findOne({ where: whereClause })

            if (!fcm || fcm === null || fcm === undefined) {
                fcm = await DeviceInfo.create(body)
            } else {
                fcm.update({ body })
            }
            return fcm;
        } catch (e: any) {
            throw new AppErrors(e);
        }
    }
    static async getUserAllDevice(userId: string) {
        return await DeviceInfo.findAll({
            where: { user_id: userId },
            attributes: ["fcm_token", "device_info", "platform_info", "role", "shop_id"]
        });
    }

    static async getDevicesByRole(userId: string, role: string | null) {
        return await DeviceInfo.findAll({
            where: { user_id: userId, role: role },
            attributes: ["fcm_token", "device_info", "platform_info", "shop_id", "role"]
        });
    }

    static async getDevicesByShopId(shopId: string) {
        return await DeviceInfo.findAll({
            where: { shop_id: shopId },
            attributes: ["fcm_token", "device_info", "platform_info"]
        });
    }


}