import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";
import { Status } from "../../utils/enum.utils";

// interface ShopAttributes {
//     id: string,
//     shop_name: string,
//     shop_tag_name: string | undefined,
//     shop_image: string | undefined,
//     address: string,
//     landmark: string | undefined,
//     latitude: string | undefined,
//     longitude: string | undefined,
//     isOwnShop: boolean,
//     gstin: string | undefined
//     updatedAt: Date
// }


export class Shop extends Model {
    id!: string;
    shop_name!: string;
    shop_tag_name: string | undefined;
    shop_image: string | undefined;
    address!: string;
    status!: Status
    landmark: string | undefined;
    latitude: string | undefined;
    longitude: string | undefined;
    isOwnShop!: boolean;
    gstin: string | undefined;
    updatedAt!: Date

}


const sequelize = SequelizeConnection.getInstance();


Shop.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        shop_name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Shop name shoulb not be empty."
                },
                notNull: {
                    msg: "Shop name shoulb not be empty."
                }
            }
        }
        ,
        shop_tag_name: DataTypes.STRING,
        shop_image: DataTypes.STRING,
        address: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Address shoulb not be empty."
                },
                notNull: {
                    msg: "Address shoulb not be empty."
                }
            }
        },
        status: {
            type: DataTypes.ENUM(...Object.values(Status)),
            defaultValue: Status.ACTIVE,
            allowNull: false,
        },
        landmark: DataTypes.STRING,
        latitude: DataTypes.STRING,
        longitude: DataTypes.STRING,
        isOwnShop: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Has own shop is requied"
                },
                notNull: {
                    msg: "Has own shop is requied"
                }
            }
        },
        gstin: DataTypes.STRING
    },
    {
        sequelize,
        modelName: "shop",
        tableName: "shops",
        timestamps: true,
    }
)