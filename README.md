{{BaseUrl}}== https://api.example.com


🔐 Authentication APIs
1. Register User

POST /users/register
Registers a new user using a mobile number.

2. Verify OTP

POST /users/verify-otp
Verifies OTP and returns a token stored automatically in Postman environment.

3. Logout

POST /users/logout
Logs out the current authenticated user.

👤 User APIs
Device Info

GET /device-info/get-user-device-info

GET /device-info/get-devices-role

GET /device-info/get-devices-shop/{shopId}

POST /device-info/save-device-info

GET /device-info/get-fcm-token-by-role

GET /device-info/get-fcm-token-by-shop-id/{shopId}

GET /device-info/get-fcm-token-by-user-id

Delivery Address

POST /users/save-address

POST /users/update-address

POST /users/mark-default-address

PUT /users/change-delivery-address-type

GET /users/get-address-type

GET /users/get-all-address

DELETE /users/delete-address/{id}

User Profile

POST /users/update-location

POST /users/update-profile

GET /users/get-user

GET /users/user-status

GET /users/get-all-users

GET /users/is-profile-completed

🏪 Shop APIs
Shop Management

POST /shops/save-shop-info

POST /shops/update-shop-info

POST /shops/update-shop-location

POST /shops/change-status

GET /shops/get-shops

GET /shops/shop-status

DELETE /shops/delete-shop/{id}

📦 Product APIs
Product Listing

GET /products/product-types

GET /products/category-types?type={type}

GET /products/get-products/{shopId}

GET /products/all-products

Product Management

POST /products/add-products

PUT /products/update-product/{productId}

GET /products/get-productsById/{productId}

DELETE /products/delete-product/{productId}

📥 Orders APIs
Order Management

POST /order/place-order

GET /order/get-orders

PUT /order/change-order-status

POST /order/return-order

PUT /order/change-address





