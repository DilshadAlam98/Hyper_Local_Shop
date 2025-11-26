import { DataTypes, Model } from "sequelize";
import { Roles } from "../../utils/enum.utils";
import { SequelizeConnection } from "../../config/database.config";


export interface DeviceInfoAttributes {
    name: string;
    brand: string;
    os: string;
    build_number: string;
}

export interface PlatformInfoAttributes {
    name: string;
    version?: string; // optional
}

export class DeviceInfo extends Model {
    id!: string;
    user_id!: string;
    role!: Roles;
    shop_id?: string;
    fcm_token!: string;

    device_info!: DeviceInfoAttributes;
    platform_info!: PlatformInfoAttributes;
}



const sequelize = SequelizeConnection.getInstance();

DeviceInfo.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    user_id: {
        type: DataTypes.UUID,
        allowNull: false
    },
    shop_id: {
        type: DataTypes.UUID,
        allowNull: true
    },
    role: {
        type: DataTypes.ENUM('user', 'shop', 'admin'), // adjust as per Roles enum
        allowNull: false
    },
    fcm_token: {
        type: DataTypes.STRING,
        allowNull: false
    },
    device_info: {
        type: DataTypes.JSON,
        allowNull: false
    },
    platform_info: {
        type: DataTypes.JSON,
        allowNull: false
    }
}, {
    sequelize,
    tableName: "device_info",
    timestamps: true
});
