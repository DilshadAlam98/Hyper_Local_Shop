// models/orderItem.model.ts
import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";
import { OrderReturnStatus } from "../../utils/enum.utils";

export class OrderItem extends Model {

    id!: string
}
const sequelize = SequelizeConnection.getInstance()

OrderItem.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        order_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },

        product_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },

        price: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },

        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },

        total_price: {
            type: DataTypes.FLOAT,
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
        tableName: "order_items",
    }
);

// Associations
