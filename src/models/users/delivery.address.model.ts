import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";
import { AddressType } from "../../utils/enum.utils";
import { UserAddressDTO } from "../../interfaces/user.addres.dto";


export class DeliveryAddress extends Model implements UserAddressDTO {
    id!: string;
    name!: string;
    mobile!: string;
    alternate_mobile: string | undefined;
    address_line_1!: string;
    address_line_2: string | undefined;
    landmark!: string;
    city!: string;
    state!: string;
    country!: string;
    lat: string | undefined;
    long: string | undefined;
    addressType!: AddressType;
    isDefault!: boolean;
}

const sequelize = SequelizeConnection.getInstance();
DeliveryAddress.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Name is required" }
            }
        },
        mobile: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Mobile number should not be empty." }
            }
        },
        alternate_mobile: {
            type: DataTypes.STRING,
            allowNull: true
        },
        address_line_1: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Address Line 1 should not be empty" }
            }
        },
        address_line_2: {
            type: DataTypes.STRING,
            allowNull: true
        },
        landmark: {
            type: DataTypes.STRING,
            allowNull: true,        // FIXED
            validate: {
                notEmpty: { msg: "Landmark should not be empty" }
            }
        },
        city: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "City should not be empty" }
            }
        },
        state: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "State should not be empty" }
            }
        },
        country: {
            type: DataTypes.STRING,
            defaultValue: "India"
        },
        lat: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        long: DataTypes.STRING,
        addressType: {
            type: DataTypes.ENUM(...Object.values(AddressType)),  // FIXED
            allowNull: false,
            defaultValue: AddressType.HOME,
        },
        isDefault: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    },
    {
        sequelize,
        tableName: "delivery_address",
        timestamps: true
    }
);
