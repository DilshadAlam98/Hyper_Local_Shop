export interface CreateShopDTO {
    userId: string,
    shop_name: string,
    sho_tag_name: string | undefined,
    shop_image: string | undefined,
    address: string,
    landmark: string | undefined,
    latitude: string | undefined,
    longitude: string | undefined,
    isOwnShop: boolean,
    gstin: string | undefined
}

export interface UpdateShopDTO {
    id: string,
    shop_name: string,
    sho_tag_name: string | undefined,
    shop_image: string | undefined,
    address: string,
    landmark: string | undefined,
    latitude: string | undefined,
    longitude: string | undefined,
    gstin: string | undefined
}


export interface UpdateShopLocationDTO {
    shop_id: string;
    latitude: string;
    longitude: string;
}
