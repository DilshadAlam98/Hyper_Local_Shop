import { DecimalDataType, Sequelize } from "sequelize";
import { SequelizeConnection } from "../config/database.config";
import { AppErrors } from "../errors/app.errors";
import { CreateProductInput } from "../interfaces/products/product";
import { Order } from "../models/order/order";
import { OrderItem } from "../models/order/order_items";
import { ProductCategoryMap } from "../models/products/product_category";
import Product from "../models/products/products";
import { CategoryType, OrderReturnStatus, OrderStatus, ProductType, Status } from "../utils/enum.utils";
import { DECIMAL } from "sequelize";
import { Json } from "sequelize/types/utils";
import { boolean, includes } from "zod";
import { ReturnOrder } from "../models/order/return.order";
import { DeliveryAddress } from "../models/users/delivery.address.model";
import { Shop } from "../models/users/shop.model";
import { da } from "zod/v4/locales";
import { User } from "../models/users/user.model";
import { HelperUtils } from "../utils/helper";

export class ProductService {
    static async getAllProductTypes(): Promise<{ label: string; value: ProductType }[]> {
        const list = Object.values(ProductType).map((value) => ({
            label: value.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            value
        }));

        return list;
    }

    static async getProductCategory(type: ProductType): Promise<{ label: string; value: CategoryType }[]> {
        const categories = ProductCategoryMap[type] || [];
        return categories.map((category) => ({
            label: category.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            value: category
        }))
    }

    static async addProduct(data: CreateProductInput): Promise<Product> {

        try {

            const shop = await Shop.findOne({ where: { id: data.shopId } })
            if (!shop) {
                throw new AppErrors("Shop doesnot exist");
            }

            const user = await User.findOne({ where: { id: data.userId } })
            if (!user) {
                throw new AppErrors("User does not exist")
            }
            const product = await Product.create({ ...data })
            return product;
        } catch (e: any) {
            throw new AppErrors(e)
        }
    }

    static async getAllProductByShopId(shopId: string): Promise<Product[]> {

        try {
            return await Product.findAll({ where: { shopId: shopId } })
        } catch (error: any) {
            throw new AppErrors(error)
        }
    }

    static async getProductByProductId(id: string): Promise<Product> {
        try {
            const products = await Product.findByPk(id);
            if (!products) {
                throw new AppErrors("Product not found!!!")
            }
            return products;
        } catch (error: any) {
            throw new AppErrors(error);
        }
    }

    static async getAllProducts(category: ProductType | undefined): Promise<Product[]> {
        try {
            const whereClause: any = {};

            if (category) {
                whereClause.product_type = category;

            }
            const products = await Product.findAll({
                where: whereClause,
                attributes: {
                    include: [
                        [Sequelize.col("shop.status"), "shop_status"],
                        [Sequelize.col("shop.latitude"), "shop_latitude"],

                        [Sequelize.col("shop.longitude"), "shop_longitude"],
                        [Sequelize.col("user.latitude"), "user_latitude"],
                        [Sequelize.col("user.longitude"), "user_longitude"],

                    ]
                },
                include: [
                    {
                        model: Shop,
                        where: { status: "active" },
                        attributes: []
                    }, {
                        model: User,
                        attributes: []

                    }
                ]
            });

            const product = products.map((p) => {
                const shopLat = parseFloat(p.dataValues.shop_latitude);
                const shopLng = parseFloat(p.dataValues.shop_longitude);
                const userLat = parseFloat(p.dataValues.user_latitude);
                const userLng = parseFloat(p.dataValues.user_longitude);
                const distance = HelperUtils.calculateDistance(shopLat, shopLng, userLat, userLng);
                delete p.dataValues.shop_latitude;
                delete p.dataValues.shop_longitude;
                delete p.dataValues.user_latitude;
                delete p.dataValues.user_longitude;
                return {
                    ...p.toJSON(),
                    shop_distance_from_user: `${Number(distance.toFixed(2))} KM`
                };
            })


            return product
        } catch (e: any) {
            throw new AppErrors(e);
        }
    }

    static async deletePreoductById(id: string): Promise<Product> {
        try {

            const product = await Product.findByPk(id);
            if (!product) {
                throw new AppErrors("Product not found")
            }

            await product.destroy();
            return product;
        } catch (error: any) {
            throw new AppErrors(error);
        }
    }


    static async updateProductById(id: string, item: any): Promise<Product> {
        try {
            const product = await Product.findByPk(id);
            if (!product) {
                throw new AppErrors("Product not found");
            }
            const updated = await product.update(item);
            return updated;
        } catch (error: any) {
            throw new AppErrors(error.message);
        }
    }


}
