# 🛒 Hyper Local API – Documentation

This repository contains the Postman API collection for the **Hyper Local Application**, which manages users, shops, products, orders, and device information.

---

## 🚀 Base URL-- https://api.example.com

Use the following environment variable inside Postman:



---

## 🔐 Authentication APIs

### **1. Register User**
**POST** `/users/register`  
Registers a user using mobile number.

### **2. Verify OTP**
**POST** `/users/verify-otp`  
Verifies OTP and returns a `Bearer token`.

### **3. Logout**
**POST** `/users/logout`  
Logs out the current authenticated user.

---

## 👤 User APIs

### **Device Info**
- **GET** `/device-info/get-user-device-info`
- **GET** `/device-info/get-devices-role`
- **GET** `/device-info/get-devices-shop/{shopId}`
- **POST** `/device-info/save-device-info`
- **GET** `/device-info/get-fcm-token-by-role`
- **GET** `/device-info/get-fcm-token-by-shop-id/{shopId}`
- **GET** `/device-info/get-fcm-token-by-user-id`

---

### **Delivery Address**
- **POST** `/users/save-address`
- **POST** `/users/update-address`
- **POST** `/users/mark-default-address`
- **PUT** `/users/change-delivery-address-type`
- **GET** `/users/get-address-type`
- **GET** `/users/get-all-address`
- **DELETE** `/users/delete-address/{id}`

---

### **User Profile**
- **POST** `/users/update-location`
- **POST** `/users/update-profile`
- **GET** `/users/get-user`
- **GET** `/users/user-status`
- **GET** `/users/get-all-users`
- **GET** `/users/is-profile-completed`

---

## 🏪 Shop APIs

- **POST** `/shops/save-shop-info`
- **POST** `/shops/update-shop-info`
- **POST** `/shops/update-shop-location`
- **POST** `/shops/change-status`
- **GET** `/shops/get-shops`
- **GET** `/shops/shop-status`
- **DELETE** `/shops/delete-shop/{id}`

---

## 📦 Product APIs

### **Product Listing**
- **GET** `/products/product-types`
- **GET** `/products/category-types?type={type}`
- **GET** `/products/get-products/{shopId}`
- **GET** `/products/all-products`

### **Product Management**
- **POST** `/products/add-products`
- **PUT** `/products/update-product/{productId}`
- **GET** `/products/get-productsById/{productId}`
- **DELETE** `/products/delete-product/{productId}`

---

## 📥 Orders APIs

- **POST** `/order/place-order`
- **GET** `/order/get-orders`
- **PUT** `/order/change-order-status`
- **POST** `/order/return-order`
- **PUT** `/order/change-address`

---

## 🧪 Testing Notes

- Token is automatically saved in Postman environment after OTP verification.
- All protected routes require the following header:




## Register user
curl -X POST "${BASEURL}/users/register" \
  -H "Content-Type: application/json" \
  -d '{ "mobile": "9588028469" }'


## Verify OTP
curl -X POST "${BASEURL}/users/verify-otp" \
  -H "Content-Type: application/json" \
  -d '{
    "otp": "5132",
    "userId": "66baebc0-911b-4cb8-b05a-3f13d98152df",
    "mobile": "9588028469"
  }'


## Logout

curl -X POST "${BASEURL}/users/logout" \
  -H "Authorization: ${AUTH}"

  ## User — Device Info

curl -X GET "${BASEURL}/device-info/get-user-device-info" \
  -H "Authorization: ${AUTH}"

## Get devices role

curl -X GET "${BASEURL}/device-info/get-devices-role" \
  -H "Authorization: ${AUTH}"

## Get devices shop (example shopId)
curl -X GET "${BASEURL}/device-info/get-devices-shop/fa4d171c-965c-46cd-9ee2-bce566179420" \
  -H "Authorization: ${AUTH}"

## Save device info

curl -X POST "${BASEURL}/device-info/save-device-info" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id":"ebbd4b92-1fe4-4a75-b562-a39e778d65fc",
    "role":"user",
    "fcm_token":"fcm_token_example_ABC123",
    "device_info": {
      "name":"iPhone 14 Pro",
      "brand":"Apple",
      "os":"iOS 17.2",
      "build_number":"21C52"
    },
    "platform_info": {
      "name":"ios",
      "version":"17.2"
    }
  }'

## Get FCM token by role
curl -X GET "${BASEURL}/device-info/get-fcm-token-by-role" \
  -H "Authorization: ${AUTH}"

## Get FCM token by shop id
curl -X GET "${BASEURL}/device-info/get-fcm-token-by-shop-id/fa4d171c-965c-46cd-9ee2-bce566179420" \
  -H "Authorization: ${AUTH}"

## Get FCM token by user id
curl -X GET "${BASEURL}/device-info/get-fcm-token-by-user-id" \
  -H "Authorization: ${AUTH}"

## User — Delivery Address
curl -X POST "${BASEURL}/users/save-address" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Dilshad Alam",
    "mobile":"9876543210",
    "address_line_1":"Theltej corporate House",
    "landmark":"Bacancy Technology",
    "city":"Ahmedabad",
    "state":"Gujarat",
    "country":"India",
    "addressType":"OFFICE",
    "isDefault": true
  }'

## Update address
curl -X POST "${BASEURL}/users/update-address" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "id":"354b69db-65bf-4c2a-86d3-73f456c22c68", "name":"Alam" }'

## Mark default address
curl -X POST "${BASEURL}/users/mark-default-address" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "id":"42cbac7e-5c51-49d9-a5a9-0efed033193d", "userId":"63f29f5d-8b37-41a7-861b-07f103666bd2" }'

## Change delivery address type
curl -X PUT "${BASEURL}/users/change-delivery-address-type" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "id":"93a4f0da-7e10-4607-8d7d-eb483e3b25a3", "addressType":"home" }'

## Get address types
curl -X GET "${BASEURL}/users/get-address-type" \
  -H "Authorization: ${AUTH}"

## Get all addresses
curl -X GET "${BASEURL}/users/get-all-address" \
  -H "Authorization: ${AUTH}"

## Delete address
curl -X DELETE "${BASEURL}/users/delete-address/354b69db-65bf-4c2a-86d3-73f456c22c68" \
  -H "Authorization: ${AUTH}"

# User — Profile

## Update location
curl -X POST "${BASEURL}/users/update-location" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "lat":"32523.93", "long":"23482.90" }'

## Update profile
curl -X POST "${BASEURL}/users/update-profile" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dilshad Shop",
    "email": "shop@gmail.com",
    "role": "shop",
    "longitude": 73.511742,
    "latitude": 22.0485393,
    "city": "Ahmedabad",
    "state": "Gujarat",
    "landmark": "Bacancy technology"
  }'

## Get user
curl -X GET "${BASEURL}/users/get-user" \
  -H "Authorization: ${AUTH}"

## Get user status
curl -X GET "${BASEURL}/users/user-status" \
  -H "Authorization: ${AUTH}"

## Get all users
curl -X GET "${BASEURL}/users/get-all-users" \
  -H "Authorization: ${AUTH}"

## Is profile completed
curl -X GET "${BASEURL}/users/is-profile-completed" \
  -H "Authorization: ${AUTH}"

# Shop

## Save shop info
curl -X POST "${BASEURL}/shops/save-shop-info" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{
    "userId":"63f29f5d-8b37-41a7-861b-07f103666bd2",
    "shop_name":"My Shop",
    "address":"123 Main Street, Mumbai",
    "isOwnShop": true
  }'

## Update shop
curl -X POST "${BASEURL}/shops/update-shop-info" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "id":"63f29f5d-8b37-41a7-861b-07f103666bd2", "shop_name":"Noor" }'

## Update shop location
curl -X POST "${BASEURL}/shops/update-shop-location" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "shop_id":"63f29f5d-8b37-41a7-861b-07f103666bd2", "latitude":"28.6139", "longitude":"77.209023" }'

## Change shop status
curl -X POST "${BASEURL}/shops/change-status" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "id":"fa4d171c-965c-46cd-9ee2-bce566179420", "status":"active" }'

## Get shops
curl -X GET "${BASEURL}/shops/get-shops" \
  -H "Authorization: ${AUTH}"

## Get shop status
curl -X GET "${BASEURL}/shops/shop-status" \
  -H "Authorization: ${AUTH}"

## Delete shop
curl -X DELETE "${BASEURL}/shops/delete-shop/b4b4ff71-5369-4c7f-aac1-3e90c71469c5" \
  -H "Authorization: ${AUTH}"

# Product

## Get product types
curl -X GET "${BASEURL}/products/product-types" \
  -H "Authorization: ${AUTH}"

## Get product types by category
curl -X GET "${BASEURL}/products/category-types?type=baby_care" \
  -H "Authorization: ${AUTH}"

## Get products by shopId
curl -X GET "${BASEURL}/products/get-products/cc40ac32-0753-427c-a947-b9483b945da4" \
  -H "Authorization: ${AUTH}"

## Get all products
curl -X GET "${BASEURL}/products/all-products" \
  -H "Authorization: ${AUTH}"

## Add product
curl -X POST "${BASEURL}/products/add-products" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{
    "product_name":"Samsung Phone",
    "product_description":"Premium quality organic brown rice rich in fiber and nutrients.",
    "product_images":[ "https://cdn.example.com/products/rice1.jpg" ],
    "thumbnail_image":"https://cdn.example.com/products/rice1.jpg",
    "brand":"24 Mantra Organic",
    "unit":"1kg",
    "product_type":"grocery",
    "product_category":"rice",
    "product_price":120,
    "discounted_price":99,
    "discount_percentage":17.5,
    "stock_quantity":200,
    "is_in_stock":true,
    "is_active":true,
    "is_featured":false,
    "shopId":"fa4d171c-965c-46cd-9ee2-bce566179420",
    "userId":"4ecac851-2e21-4b8a-b13a-639b9129c3fb"
  }'

## Update product
curl -X PUT "${BASEURL}/products/update-product/eec8ca62-fb88-4be2-9d16-5472756b923a" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "product_name":"Dilshad Brown Rice", "product_description":"Updated description" }'

## Get product by id
curl -X GET "${BASEURL}/products/get-productsById/ea33d7ed-fd9a-4096-86fe-36c2356c8c54"

## Delete product
curl -X DELETE "${BASEURL}/products/delete-product/ea33d7ed-fd9a-4096-86fe-36c2356c8c54" \
  -H "Authorization: ${AUTH}"


# Orders

## Place order
curl -X POST "${BASEURL}/order/place-order" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{
    "shop_id":"fa4d171c-965c-46cd-9ee2-bce566179420",
    "user_id":"ebbd4b92-1fe4-4a75-b562-a39e778d65fc",
    "delivery_address_id":"93a4f0da-7e10-4607-8d7d-eb483e3b25a3",
    "items":[ { "product_id":"ea33d7ed-fd9a-4096-86fe-36c2356c8c54", "quantity":2 } ]
  }'


## Get orders
curl -X GET "${BASEURL}/order/get-orders" \
  -H "Authorization: ${AUTH}"


## Change order status
curl -X PUT "${BASEURL}/order/change-order-status" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "id":"4f1c5d5b-0970-412d-93d0-94470737c4fd","status":"delivered" }'


## Return order
curl -X POST "${BASEURL}/order/return-order" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "order_id":"4f1c5d5b-0970-412d-93d0-94470737c4fd", "reason":"Found better Price", "return_all":false, "items":["d3852f30-3455-4584-95f5-6984960f992a"] }'


## Change delivery address for order
curl -X PUT "${BASEURL}/order/change-address" \
  -H "Authorization: ${AUTH}" \
  -H "Content-Type: application/json" \
  -d '{ "order_id":"4f1c5d5b-0970-412d-93d0-94470737c4fd", "delivery_address_id":"1a7e76d3-5e7b-4d3a-b290-3d10b135b9eb" }'

 ## End of cURL examples
