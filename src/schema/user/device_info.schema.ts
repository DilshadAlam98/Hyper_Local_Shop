import { z } from "zod";
import { Roles } from "../../utils/enum.utils";

export const DeviceInfoSchema = z.object({
    user_id: z.string().uuid({ message: "Invalid user_id format" }),
    shop_id: z.string().optional(),

    role: z.nativeEnum(Roles, { message: "Role shold be admin | user | shop" }),

    fcm_token: z.string({ message: "Token is required" }),

    device_info: z.object({
        name: z.string(),
        brand: z.string(),
        os: z.string(),
        build_number: z.string(),
    }),

    platform_info: z.object({
        name: z.string(),
        version: z.string().optional(),
    }),
});
