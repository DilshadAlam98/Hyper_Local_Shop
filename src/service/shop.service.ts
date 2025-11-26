import { AppErrors } from "../errors/app.errors";
import { CreateShopDTO, UpdateShopDTO, UpdateShopLocationDTO } from "../interfaces/shop.dto";
import { SequelizeConnection } from "../config/database.config";
import { HelperUtils } from "../utils/helper";
import { Shop } from "../models/users/shop.model";
import { Status } from "../utils/enum.utils";

export class ShopService {
    static async saveShopInfo(data: CreateShopDTO,): Promise<Shop> {
        try {
            const shop = await Shop.create({ ...data, userId: data.userId })
            return shop;
        } catch (error: any) {
            throw new AppErrors(error.message);
        }
    }

    static async updateShop(data: UpdateShopDTO): Promise<Shop> {
        const sequelize = SequelizeConnection.getInstance();
        const transaction = await sequelize.transaction();
        try {
            const shop = await Shop.findByPk(data.id);
            if (!shop) {
                throw new AppErrors("Shop not found")
            }
            shop.update(data)
            return shop;
        } catch (error: any) {
            throw new AppErrors(error.message)
        }
    }

    static async updateShopLocation(data: UpdateShopLocationDTO): Promise<void> {
        try {
            const shop = await Shop.findByPk(data.shop_id);
            if (!shop) {
                throw new AppErrors("Shop doensot exists");
            }
            const shouldUpdate = HelperUtils.shouldUpdateLocation(shop.updatedAt);

            if (shop.latitude === null || shop.latitude === undefined || shop.longitude === null || shop.longitude == undefined) {
                await shop.update(data);
                return;
            }
            if (shouldUpdate) {
                await shop.update(data);
            }
        } catch (e: any) {
            throw new AppErrors(e);
        }

    }


    static async getShopsOfUser(userId: string): Promise<Shop[]> {
        try {
            const shop = await Shop.findAll({ where: { userId: userId } })
            return shop
        } catch (e: any) {
            throw new AppErrors(e.message);
        }
    }


    static async deleteShop(shopId: String): Promise<void> {
        try {
            await Shop.destroy({ where: { id: shopId } })
        } catch (e: any) {
            throw new AppErrors(e.message)

        }
    }
    static async changeShopStatus(id: string, status: Status): Promise<Shop> {

        try {
            const shop = await Shop.findByPk(id);
            if (!shop) {
                throw new AppErrors("No shop found")
            }
            await shop?.update({ status })
            return shop;
        } catch (error: any) {
            throw new AppErrors(error);
        }
    }

    static async getShopStatus(): Promise<{ label: string; value: Status }[]> {
        const list = Object.values(Status).map((value) => (
            {
                label: value.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                value
            }
        ))
        return list;
    }
}