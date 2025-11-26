import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";

/// Routes
import userRoute from "../src/routes/user.route"
import shopRoute from "../src/routes/shop.route"
import orderRoute from "../src/routes/order.route"
import productType from "../src/routes/product.route";
import deviceRoute from "../src/routes/device.route"

import { requestContext } from "./utils/request.context";

dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());

// ⭐ 1. CONTEXT MIDDLEWARE (MUST BE FIRST)
app.use((req, res, next) => {
    requestContext.run({ req, res }, () => {
        next();
    });
});

// 2. ROUTES
app.use('/api/users', userRoute);

app.use('/api/shops', shopRoute);

app.use('/api/products', productType);

app.use('/api/order', orderRoute)
app.use('/api/device-info', deviceRoute)


app.get("/api", (req, res) => {
    res.json({ message: "Server Running" });
});

export default app;
