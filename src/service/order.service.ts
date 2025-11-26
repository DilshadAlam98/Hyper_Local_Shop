import { SequelizeConnection } from "../config/database.config";
import { AppErrors } from "../errors/app.errors";
import { Order } from "../models/order/order";
import { OrderItem } from "../models/order/order_items";
import { ReturnOrder } from "../models/order/return.order";
import Product from "../models/products/products";
import { Shop } from "../models/users/shop.model";
import { DeliveryAddress } from "../models/users/delivery.address.model";
import { User } from "../models/users/user.model";
import { OrderReturnStatus, OrderStatus } from "../utils/enum.utils";

export class OrderService {
    static async placeOrder(body: any): Promise<any> {
        const sequelize = SequelizeConnection.getInstance();
        const transaction = await sequelize.transaction();
        const { shop_id, user_id, delivery_address_id, items } = body;

        const shop = await Shop.findOne({ where: { id: shop_id } })
        if (!shop) {
            throw new AppErrors("Invalid shop Id")
        }

        const user = await User.findOne({ where: { id: user_id } })

        if (!user) {
            throw new AppErrors("Invalid user Id")
        }

        const deliveryAddresss = await DeliveryAddress.findOne({ where: { id: delivery_address_id } })

        if (!deliveryAddresss) {
            throw new AppErrors("Invalid delivery adddress Id")
        }


        if (!items || items.length === 0) {
            throw new AppErrors("Items are required")
        }

        const total_amount = items.reduce(
            (sum: number, item: any) => sum + item.price * item.quantity,
            0
        );

        const order = await Order.create({
            user_id: user_id,
            shop_id: shop_id,
            delivery_address_id,
            total_amount,

        }, { transaction })

        let product_ids = [];



        for (const item of items) {

            if (!item.product_id) {
                throw new AppErrors("Product id is required")
            }
            if (!item.quantity) {
                throw new AppErrors("Quantity  is required")
            }

            const product = await Product.findOne({ where: { id: item.product_id } })

            if (!product) {
                throw new AppErrors("Invalid product ids")
            }
            product_ids.push(item.product_id);
            await OrderItem.create({
                order_id: order.id,
                product_id: product.id,
                product_name: product.product_name,
                price: product.product_price,
                quantity: item.quantity,
                total_price: product.product_price * item.quantity,

            }, { transaction })
        }
        await transaction.commit();

        return { ...order.toJSON(), product_ids };
    }

    static async getOrder(userId: string, isDelivered: boolean | undefined, is_return_request: boolean | undefined): Promise<any> {

        let whereClause: any = {};
        whereClause.user_id = userId;

        if (isDelivered) {
            whereClause.isDelivered = true;
        }

        if (is_return_request) {
            whereClause.is_return_request = true;
        }
        const orders = await Order.findAll(
            {
                where: whereClause,
                include: [
                    {
                        model: OrderItem, as: "items",
                        where: { is_return_request: is_return_request },
                        include: [
                            {
                                model: Product,
                                as: "product",
                                attributes: ["product_name", "product_description", "product_images", "thumbnail_image", "brand"]
                            }
                        ]

                    },
                    {
                        model: DeliveryAddress,
                        as: "delivery_address"
                    }


                ],
                order: [["createdAt", "DESC"]]
            }
        )
        if (!orders) {
            throw new AppErrors("You dont have any order yet!!")
        }
        return orders;
    }

    static async changeOrderStatus(id: string, status: OrderStatus): Promise<any> {
        const order = await Order.findByPk(id);
        let isDelivered = false;
        if (status.toLocaleLowerCase() === OrderStatus.DELIVERED) {
            isDelivered = true;
        }
        await order?.update({ status: status, isDelivered: isDelivered })
        return order;
    }

    static async changeDeliveryAddress(order_id: string, delivery_address_id: string): Promise<Order> {

        const order = await Order.findByPk(order_id);

        if (order?.status === OrderStatus.CANCELED) {
            throw new AppErrors("You cannot change the delivery address as your order canceled")
        }

        if (order?.status !== OrderStatus.PLACED) {
            throw new AppErrors("You cannot change the delivery address as your order is on the way")
        }

        await order.update({ delivery_address_id })
        return order;
    }

    static async requestForReturn(order_id: string, items: any, reason: string, return_all: boolean): Promise<any> {

        const sequelize = SequelizeConnection.getInstance();
        const transaction = await sequelize.transaction();
        const order = await Order.findOne({ where: { id: order_id }, transaction })

        if (!order) {
            throw new AppErrors("No order found!!!")
        }

        if (order.status !== OrderStatus.DELIVERED) {
            throw new AppErrors("Your order is not delivered yet, only delivered order can be returned")
        }



        try {
            if (return_all) {
                await order.update({
                    is_return_request: true,
                    return_request_status: OrderReturnStatus.PENDING,
                    return_reason: reason,
                }, { transaction })
                const orderItems = await OrderItem.findAll({ where: { order_id }, transaction })

                await Promise.all(orderItems.map(async (item) => {
                    await item.update(
                        {
                            is_return_request: true,
                            return_request_status: OrderReturnStatus.PENDING,
                            return_reason: reason,
                        }, { transaction }
                    );
                    await ReturnOrder.create({
                        order_id: order_id,
                        order_item_id: item.id,
                        user_id: order.user_id,
                        reason: reason,
                    }, { transaction })

                }))


            } else {
                if (items && items.length > 0) {

                    const orderItems = await OrderItem.findAll({ where: { id: items, order_id }, transaction })

                    await Promise.all(orderItems.map(async (item) => {
                        await item.update({
                            is_return_request: true,
                            return_request_status: OrderReturnStatus.PENDING,
                            return_reason: reason,
                        }, { transaction });

                        await ReturnOrder.create({
                            order_id: order_id,
                            order_item_id: item.id,
                            user_id: order.user_id,
                            reason: reason,
                        }, { transaction })

                    })
                    );

                }
            }
            await transaction.commit();

            return {
                order_id: order_id,
                is_return_request: true,
                return_request_status: OrderReturnStatus.PENDING,
                return_reason: reason
            }
        } catch (e: any) {
            await transaction.rollback();
            throw new AppErrors(e.message)
        }


    }
}