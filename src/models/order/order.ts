// models/order.model.ts
import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";
import { OrderReturnStatus, OrderStatus, PaymentMethods } from "../../utils/enum.utils";


export interface OrderAttributes {
    id: string;
    user_id: string;
    shop_id: string;
    total_amount: number;
    status: OrderStatus;   // pending, accepted, packed, shipped, delivered, cancelled
    payment_status: PaymentMethods; // pending, paid, failed, refunded
    isDelivered: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    delivery_address_id: string
    is_return_request: boolean
    return_reason: string;
    return_request_status: OrderReturnStatus | undefined
}

export class Order extends Model implements OrderAttributes {
    is_return_request!: boolean;
    return_request_status: OrderReturnStatus | undefined;
    return_reason!: string
    id!: string;
    user_id!: string;
    shop_id!: string;
    total_amount!: number;
    status!: OrderStatus;
    payment_status!: PaymentMethods;
    isDelivered!: boolean;
    createdAt?: Date | undefined;
    updatedAt?: Date | undefined;
    delivery_address_id!: string

}

const sequelize = SequelizeConnection.getInstance();

Order.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        user_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        shop_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },

        total_amount: {
            type: DataTypes.DECIMAL,
            allowNull: false,
        },

        status: {
            type: DataTypes.ENUM(...Object.values(OrderStatus)),
            defaultValue: OrderStatus.PENDING,
        },

        payment_status: {
            type: DataTypes.ENUM(...Object.values(PaymentMethods)),
            defaultValue: PaymentMethods.COD,
        },

        delivery_address_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        isDelivered: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            allowNull: false,
        },
        is_return_request: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
        return_request_status: {
            type: DataTypes.ENUM(...Object.values(OrderReturnStatus)),
            allowNull: true,
        },
        return_reason: {
            type: DataTypes.STRING,
            allowNull: true,
        }
    },
    {
        sequelize,
        tableName: "orders",
        modelName: "order"
    }
);
