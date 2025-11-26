import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";
import { Roles, Status } from "../../utils/enum.utils";





export class User extends Model {
    id!: string;
    name: string | undefined;
    mobile!: string;
    email: string | undefined;
    role!: string;
    status!: Status;
    isLogin!: boolean;
    gender!: string;
    latitude!: number;
    longitude!: number;
    city: string | undefined;
    state: string | undefined;
    landmark: string | undefined;
    isProfileCompleted!: boolean;

}

const sequelize = SequelizeConnection.getInstance();

User.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: null
        },
        mobile: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Mobile number is required."
                },
                notNull: {
                    msg: "Mobile number is required."
                }
            }
        },
        email: {
            type: DataTypes.STRING,
            allowNull: true,

        },
        role: {
            type: DataTypes.ENUM(...Object.values(Roles)),
            defaultValue: Roles.USER,

        },
        status: {
            type: DataTypes.ENUM(...Object.values(Status)),
            defaultValue: Status.ACTIVE,
            allowNull: false,
        },
        isLogin: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,

        },
        longitude: {
            type: DataTypes.DOUBLE,
            allowNull: true

        },
        latitude: {
            type: DataTypes.DOUBLE,
            allowNull: true,

        },
        city: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        state: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        landmark: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        isProfileCompleted: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        }
    },
    {
        sequelize,
        modelName: "user",
        tableName: "users",
        timestamps: true,
    }
)