import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";
import { OrderReturnStatus } from "../../utils/enum.utils";




export class ReturnOrder extends Model {
    id!: string;
    order_id!: string;
    order_item_id!: string;
    user_id!: string;
    reason!: string;
    status!: OrderReturnStatus;
    createdAt!: Date;
    updatedAt!: Date;
}

const sequelize = SequelizeConnection.getInstance();
ReturnOrder.init(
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
        order_item_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        reason: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        status: {
            type: DataTypes.ENUM(...Object.values(OrderReturnStatus)),
            defaultValue: OrderReturnStatus.PENDING,
            allowNull: false,
        }
    },
    {
        sequelize,
        tableName: "return-orders",
        timestamps: true,
    }
)