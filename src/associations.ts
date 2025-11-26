import { Order } from "./models/order/order";
import { OrderItem } from "./models/order/order_items";
import Product from "./models/products/products";
import { ReturnOrder } from "./models/order/return.order";
import { User } from "./models/users/user.model";
import { OTP } from "./models/users/otp.modle";
import { DeliveryAddress } from "./models/users/delivery.address.model";
import { Shop } from "./models/users/shop.model";
import { DeviceInfo } from "./models/users/device_info.model";


OTP.belongsTo(User);

DeliveryAddress.belongsTo(User)
Shop.belongsTo(User);

Product.belongsTo(Shop)
Product.belongsTo(User);

Order.hasMany(OrderItem, {
    foreignKey: "order_id",
    as: "items",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

Order.belongsTo(DeliveryAddress, {
    foreignKey: "delivery_address_id",
    as: "delivery_address",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
})
OrderItem.belongsTo(Product, {
    foreignKey: "product_id",
    as: "product",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
})
OrderItem.belongsTo(Order, { foreignKey: "order_id" });

ReturnOrder.belongsTo(Order, { foreignKey: "order_id", as: "order" })
ReturnOrder.belongsTo(OrderItem, { foreignKey: "order_item_id", as: "orderItems" })



DeviceInfo.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});

DeviceInfo.belongsTo(Shop, {
    foreignKey: "shop_id",
    as: "shop"
});