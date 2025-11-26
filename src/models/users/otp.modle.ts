import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";

export class OTP extends Model {
    id!: string;
    isVerified!: boolean | false;
    code!: string;
    mobile!: string;
    expireAt!: Date;
}

const sequelize = SequelizeConnection.getInstance();

OTP.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        isVerified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        code: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        mobile: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        expireAt: {
            type: DataTypes.DATE,
            allowNull: false,
            /// for 5 mins default
        }
    },
    {
        sequelize,
        modelName: "otp",
        tableName: "otp_records",
        timestamps: true,
    }
)