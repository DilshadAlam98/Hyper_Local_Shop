import { CategoryType, ProductType } from "../../utils/enum.utils";

export const ProductCategoryMap: Record<ProductType, CategoryType[]> = {
    [ProductType.GROCERY]: [
        CategoryType.ATTA_FLOURS,
        CategoryType.RICE,
        CategoryType.DAL_PULSES,
        CategoryType.OILS,
        CategoryType.SPICES,
        CategoryType.DRY_FRUITS,
        CategoryType.SALT_SUGAR,
    ],
    [ProductType.ACCESSORIES]: [
        CategoryType.MOBILES,
        CategoryType.HEADPHONES,
        CategoryType.OTHERS,

    ],

    [ProductType.VEGETABLE]: [
        CategoryType.LEAFY_VEGETABLES,
        CategoryType.ROOT_VEGETABLES,
        CategoryType.EXOTIC_VEGETABLES,
    ],

    [ProductType.FRUIT]: [
        CategoryType.CITRUS_FRUITS,
        CategoryType.BERRIES,
        CategoryType.TROPICAL_FRUITS,
    ],

    [ProductType.DAIRY]: [
        CategoryType.MILK,
        CategoryType.CHEESE,
        CategoryType.BUTTER_GHEE,
        CategoryType.CURD_YOGURT,
    ],

    [ProductType.MEAT]: [
        CategoryType.CHICKEN,
        CategoryType.MUTTON,
    ],

    [ProductType.SEAFOOD]: [
        CategoryType.FISH,
        CategoryType.PRAWNS,
    ],

    [ProductType.BEVERAGE]: [
        CategoryType.SOFT_DRINKS,
        CategoryType.JUICES,
    ],

    [ProductType.SNACK]: [
        CategoryType.CHIPS,
        CategoryType.BISCUITS,
        CategoryType.NAMKEEN,
    ],

    [ProductType.BAKERY]: [],

    [ProductType.FROZEN]: [
        CategoryType.FROZEN_VEG,
        CategoryType.FROZEN_SNACKS,
    ],

    [ProductType.PERSONAL_CARE]: [
        CategoryType.HAIR_CARE,
        CategoryType.SKIN_CARE,
        CategoryType.ORAL_CARE,
    ],

    [ProductType.HOME_CARE]: [
        CategoryType.HOME_CLEANING,
        CategoryType.LAUNDRY,
    ],

    [ProductType.BABY_CARE]: [
        CategoryType.BABY_FOOD,
        CategoryType.DIAPERS,
    ],

    [ProductType.PET_CARE]: [
        CategoryType.PET_FOOD,
    ],
};
