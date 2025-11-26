import { DataTypes, Model } from "sequelize";
import { SequelizeConnection } from "../../config/database.config";
import { CategoryType, ProductType } from "../../utils/enum.utils";

export interface ProductAttributes {
    id: string;

    product_name: string;
    product_description?: string;

    product_images?: string[];       // multiple images
    thumbnail_image?: string;        // primary image

    brand?: string;
    unit?: string;                   // e.g. "1kg", "500g", "1L"

    product_type: ProductType;
    product_category: CategoryType;

    product_price: number;           // MRP
    discounted_price?: number;       // selling price
    discount_percentage?: number;    // auto-calculated or stored

    stock_quantity?: number;         // inventory
    is_in_stock?: boolean;           // auto-boolean

    is_active?: boolean;             // visibility
    is_featured?: boolean;           // for homepage or other sections

    created_at?: Date;
    updated_at?: Date;
}



const sequelize = SequelizeConnection.getInstance();

export class Product extends Model implements ProductAttributes {
    public id!: string;
    public product_name!: string;
    public product_description?: string;

    public product_images?: string[];
    public thumbnail_image?: string;

    public brand?: string;
    public unit?: string;

    public product_type!: ProductType;
    public product_category!: CategoryType;

    public product_price!: number;
    public discounted_price?: number;
    public discount_percentage?: number;

    public stock_quantity?: number;
    public is_in_stock?: boolean;

    public is_active?: boolean;
    public is_featured?: boolean;

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

Product.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        product_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        product_description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },

        product_images: {
            type: DataTypes.JSON, // Store string[] as JSON
            allowNull: true,
        },

        thumbnail_image: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        brand: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        unit: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        product_type: {
            type: DataTypes.ENUM(...Object.values(ProductType)),
            allowNull: false,
        },

        product_category: {
            type: DataTypes.ENUM(...Object.values(CategoryType)),
            allowNull: false,
        },

        product_price: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },

        discounted_price: {
            type: DataTypes.FLOAT,
            allowNull: true,
        },

        discount_percentage: {
            type: DataTypes.FLOAT,
            allowNull: true,
        },

        stock_quantity: {
            type: DataTypes.INTEGER,
            allowNull: true,
            defaultValue: 0,
        },

        is_in_stock: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },

        is_featured: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
    },
    {
        sequelize,
        modelName: "product",
        tableName: "products",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
);

export default Product;
