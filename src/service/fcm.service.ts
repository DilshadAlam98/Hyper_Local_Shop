import { DeviceInfo } from "../models/users/device_info.model";

export class FcmService {
    static async getTokensByUserId(userId: string) {
        const records = await DeviceInfo.findAll({
            where: { user_id: userId },
            attributes: ["fcm_token"]
        });
        return records.map(r => r.fcm_token);
    }
    static async getTokensByShopId(shopId: string) {
        const records = await DeviceInfo.findAll({
            where: { shop_id: shopId },
            attributes: ["fcm_token"]
        });
        return records.map(r => r.fcm_token);
    }
    static async getTokenByRole(userId: string, role: string): Promise<string[]> {
        const tokens = await DeviceInfo.findAll({
            where: { user_id: userId, role: role },
            attributes: ["fcm_token"]
        });

        return tokens.map(t => t.fcm_token);
    }
}
