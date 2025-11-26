import { AddressType } from "../utils/enum.utils";

export interface UserAddressDTO {
    id: string,
    name: string;
    mobile: string,
    alternate_mobile: string | undefined,
    address_line_1: string,
    address_line_2: string | undefined,
    landmark: string,
    city: string,
    state: string,
    country: string,
    lat: string | undefined,
    long: string | undefined,
    addressType: AddressType,
    isDefault: boolean
}