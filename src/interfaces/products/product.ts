import { z } from "zod";

export const CreateProductDTO = z.object({
    userId: z.string().min(1, "User ID is required"),
    shopId: z.string().min(1, "Shop ID is required"),

    product_name: z.string().min(1, "Product name is required"),
    product_description: z.string().optional(),

    product_images: z.array(z.string()).optional(),
    thumbnail_image: z.string().optional(),

    brand: z.string().min(1, "Brand is required"),
    unit: z.string().min(1, "Unit is required"),

    product_type: z.string().min(1, "Product type is required"),
    product_category: z.string().min(1, "Product category is required"),

    product_price: z.number(),
    discounted_price: z.number(),
    discount_percentage: z.number(),

    stock_quantity: z.number(),

    is_in_stock: z.boolean(),

    is_active: z.boolean(),

    is_featured: z.boolean()
});

export type CreateProductInput = z.infer<typeof CreateProductDTO>;
