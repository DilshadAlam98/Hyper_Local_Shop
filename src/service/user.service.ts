import { where } from "sequelize";
import { SequelizeConnection } from "../config/database.config";
import { AppErrors } from "../errors/app.errors";
import { UserAddressDTO } from "../interfaces/user.addres.dto";
import { UserDTO } from "../interfaces/user.dto";
import { blackListToken } from "../middlewares/auth.middleware";
import { HelperUtils } from "../utils/helper";
import { User } from "../models/users/user.model";
import { OTP } from "../models/users/otp.modle";
import { DeliveryAddress } from "../models/users/delivery.address.model";
import { AddressType } from "../utils/enum.utils";
import { DeviceInfo } from "../models/users/device_info.model";
import { Shop } from "../models/users/shop.model";
import { boolean } from "zod";

export class UserService {

    static async registerUser(mob: string): Promise<any> {
        let user = await HelperUtils.findUserByPhone(mob);
        if (!user) {
            user = await User.create({ mobile: mob })
        }
        const otp = HelperUtils.generateOTP();
        const expireAt = new Date(Date.now() + 5 * 60 * 1000)
        let otpRecords = await OTP.findOne({ where: { mobile: mob, userId: user.id } })
        if (!otpRecords) {
            otpRecords = await OTP.create({ code: otp, mobile: mob, userId: user.id, expireAt: expireAt });
        }
        otpRecords.update({ code: otp, mobile: mob, expireAt: expireAt });

        return {
            otp: otp,
            userId: user.id,
            mobile: mob,
        }
    }

    static async verifyOTP(otp: string, mobile: string, userId?: string): Promise<User> {
        try {
            const record = await OTP.findOne({
                where: { code: otp, mobile, userId }
            });

            if (!record) {
                throw new AppErrors("Invalid OTP or mobile number");
            }

            const now = new Date();

            if (now > record.expireAt) {
                throw new AppErrors("OTP has expired. Please request a new one.");
            }

            await record.update({ isVerified: true });
            const user = await User.findByPk(userId);
            // const isProfileCompleted = user?.name !== null && user?.email !== null;

            await user?.update({ isLogin: true })



            if (!user) {
                throw new AppErrors("User not found");
            }

            return user;
        } catch (error: any) {
            throw new AppErrors(error.message || "Something went wrong while verifying OTP");
        }
    }

    static async updateLatLong(lat: string, long: string, userId: string) {
        try {
            const [affectedRoes] = await User.update({ latitude: lat, longitude: long, }, { where: { id: userId } })
        } catch (e: any) {
            throw new AppErrors(e.message);
        }
    }

    static async updateUserProfile(data: any, userId: string): Promise<any> {
        try {

            const user = await User.findByPk(userId);
            if (!user) {
                throw new AppErrors("No user found!!")
            }
            const isProfileCompleted = data?.name !== null && data?.email !== null;
            let isShopProfileCompleted = false;
            const isShop = data.role.toLowerCase() === "shop";
            if (isShop) {
                const shop = await Shop.findOne({ where: { userId: user.id } });
                if (!shop) {
                    isShopProfileCompleted = !!shop;
                } else {
                    isShopProfileCompleted = shop.shop_name !== null && shop.address !== null && shop.isOwnShop !== null
                }

            }

            const is_everything_completed = isShop
                ? isProfileCompleted && isShopProfileCompleted
                : isProfileCompleted;

            await user?.update({ ...data, isProfileCompleted: isProfileCompleted })

            const { isProfileCompleted: _, ...userData } = user.toJSON();

            return {
                ...userData,
                is_everything_completed: is_everything_completed,
                is_profile_completed: isProfileCompleted,
                ...(user.role === "shop" && { is_shop_profile_completed: isShopProfileCompleted }),
            };

        } catch (error: any) {
            throw new AppErrors(error.message)
        }
    }

    static async getUser(id: string): Promise<User | null> {
        try {
            const user = await User.findByPk(id);
            if (!user) throw new AppErrors("User not found!!")
            return user;
        } catch (error: any) {
            throw new AppErrors(error.message)
        }
    }

    static async getAllUsers(): Promise<User[]> {
        try {
            return await User.findAll();
        } catch (error: any) {
            throw new AppErrors(error);

        }
    }

    static async logoutUser(token: string): Promise<void> {
        try {
            blackListToken(token)
        } catch (error: any) {
            throw new AppErrors(error.message);
        }
    }

    static async saveAddress(body: UserAddressDTO, userId: string): Promise<DeliveryAddress> {
        const sequelize = SequelizeConnection.getInstance();
        const transaction = await sequelize.transaction();
        try {
            if (body.isDefault) {
                await DeliveryAddress.update(
                    { isDefault: false },
                    { where: { userId: userId }, transaction }
                );
            }

            const newAddress = await DeliveryAddress.create({ ...body, userId }, { transaction })

            await transaction.commit();
            return newAddress;


        } catch (e: any) {
            await transaction.rollback();
            throw new AppErrors(e.message);
        }


    }

    static async updateAddress(body: UserAddressDTO): Promise<DeliveryAddress> {
        try {

            const address = await DeliveryAddress.findByPk(body.id);

            if (!address) {
                throw new AppErrors("Address not found")
            }
            await address?.update({ ...body })

            return address;
        } catch (error: any) {
            throw new AppErrors(error.message);
        }

    }


    static async getAllAddress(offest: number | 1, take: number | 10): Promise<DeliveryAddress[]> {
        try {
            const address = await DeliveryAddress.findAll({ offset: offest, limit: take });
            return address;
        } catch (error: any) {
            throw new AppErrors(error.message);
        }
    }

    static async deleteUserAddress(addressId: string): Promise<void> {
        try {
            const address = await DeliveryAddress.findOne({ where: { id: addressId } })
            if (!address) {
                throw new AppErrors("No address associated with the details..")
            }
            if (address.isDefault) {
                throw new AppErrors("Default address cannot be deleted");
            }
            address.destroy();
            return;
        } catch (e: any) {
            throw new AppErrors(e.message)
        }
    }


    static async markAddressAsDefault(addressId: string, userId: string): Promise<void> {
        const sequelize = SequelizeConnection.getInstance();
        const transaction = await sequelize.transaction();
        try {

            /// Find the Address of the user using the user Id
            const address = await DeliveryAddress.findOne({ where: { userId: userId, id: addressId } })

            // Check if the address exist.
            if (!address) {
                throw new AppErrors("Address not found for the user.")
            }


            /// mark default of all the address belong to that user
            await DeliveryAddress.update(
                { isDefault: false, },
                { where: { userId: userId }, transaction },
            )

            /// update the address isDefault=true of the user which id belong to addressId
            await address.update(
                { isDefault: true },
                { where: { id: addressId }, transaction }
            )

            /// if everything is success then commit the transaction
            transaction.commit();


        } catch (e: any) {

            transaction.rollback();
            throw new AppErrors(e.message)
        }
    }


    static async getAddressType(): Promise<{ label: string, value: AddressType }[]> {
        const list = Object.values(AddressType).map((value) => ({
            label: value.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            value
        }))
        return list;
    }

    static async changeDelieryAddressType(id: string, addressType: AddressType): Promise<DeliveryAddress> {
        try {
            const deliveryAddress = await DeliveryAddress.findByPk(id);

            if (!deliveryAddress) {
                throw new AppErrors("!user not found")
            }

            await deliveryAddress.update({ addressType })
            return deliveryAddress;
        } catch (error: any) {
            throw new AppErrors(error);
        }
    }

    static async isProfileCompleted(userId: string, role: string): Promise<any> {

        const user = await User.findOne({ where: { id: userId, role: role } })

        if (!user) {
            throw new AppErrors("No user found!!")
        }

        const isUserProfileCompleted = user.name !== null && user.email !== null && user.gender !== null;
        if (user.role === "shop") {
            const shop = await Shop.findOne({ where: { userId: userId } })

            if (!shop) {
                throw new AppErrors("Shop not found as the user role is shop")
            }
            const isShopProfileCompleted = shop?.shop_name !== null && shop?.isOwnShop !== null && shop?.address !== null && shop?.status !== null && shop?.isOwnShop !== null;
            return {
                is_profile_completed: isUserProfileCompleted,
                is_shop_profile_completed: isShopProfileCompleted,
                is_completed: isUserProfileCompleted && isShopProfileCompleted,
                role: role
            }
        }

        return {
            is_profile_completed: isUserProfileCompleted,
            role: role

        }





    }
}