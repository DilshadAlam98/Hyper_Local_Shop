import { AuthRequest } from "../middlewares/auth.middleware";
import { OrderService } from "../service/order.service";
import { ApiResponse } from "../utils/apiResponse";
import { Response } from "express";

export class OrderController {
    static async orderProduct(req: AuthRequest, res: AuthRequest): Promise<void> {
        await OrderService.placeOrder(req.body)
            .then((value) => ApiResponse.success("Order placed successfully", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getOrder(req: AuthRequest, res: Response): Promise<void> {
        const { isDelivered, is_return_request } = req.query;

        const deliver = isDelivered?.toString() === "true";
        const returnReq = is_return_request?.toString() === "true";

        await OrderService.getOrder(req.user!.id, deliver, returnReq)
            .then((value) => ApiResponse.success("Order Fetched successfully..", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async changeOrderStatus(req: AuthRequest, res: Response): Promise<void> {
        const { id, status } = req.body;
        await OrderService.changeOrderStatus(id, status)
            .then((value) => ApiResponse.success(value))
            .catch((e) => ApiResponse.error(e));
    }


    static async changeDeliveryAddress(req: AuthRequest, res: Response): Promise<void> {
        const { order_id, delivery_address_id } = req.body;

        await OrderService.changeDeliveryAddress(order_id, delivery_address_id)
            .then((value) => ApiResponse.success("Delivery Address Changed", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async returnOrder(req: AuthRequest, res: Response): Promise<void> {
        const { order_id, items, reason, return_all } = req.body;
        await OrderService.requestForReturn(order_id, items, reason, return_all)
            .then((value) => ApiResponse.success("Return request submitted", value))
            .catch((e) => ApiResponse.error(e))
    }
}