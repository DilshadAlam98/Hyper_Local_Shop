import { Response, Request } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { ProductService } from "../service/product.service";
import { ApiResponse } from "../utils/apiResponse";
import { ProductType } from "../utils/enum.utils";
import { CreateProductDTO } from "../interfaces/products/product";
import { AppErrors } from "../errors/app.errors";
import { success } from "zod";
import { log } from "console";

export class ProductController {

    static getAllProductType(req: AuthRequest, res: Response) {
        ProductService.getAllProductTypes()
            .then((value) => ApiResponse.success("Product Type fetched", value))
            .catch((e) => ApiResponse.error(e))
    }

    static getAllCategoryByProduct(req: AuthRequest, res: Response) {
        const type = req.query.type as ProductType;
        if (!type) {
            ApiResponse.error("Category type is required")
            return;
        }
        ProductService.getProductCategory(type)
            .then((value) => ApiResponse.success("Category fetched", value))
            .catch((e) => ApiResponse.error(e));
    }

    static async addProduct(req: AuthRequest, res: Response): Promise<void> {

        const product = req.body;

        const parsed = CreateProductDTO.safeParse(product)
        if (!parsed.success) {
            ApiResponse.error(parsed.error);


        }

        await ProductService.addProduct(product)
            .then((value) => ApiResponse.success("Product Added", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getAllProductByShopId(req: AuthRequest, res: Response): Promise<void> {
        const shopId = req.params.shopId;

        await ProductService.getAllProductByShopId(shopId)
            .then((value) => ApiResponse.success("Product Fetched", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async getProductByProductId(req: AuthRequest, res: Response): Promise<void> {
        const id = req.params.id;

        await ProductService.getProductByProductId(id)
            .then((value) => ApiResponse.success("Product fetched successfully", value))
            .catch((e) => ApiResponse.error(e))
    }


    static async getAllProducts(req: AuthRequest, res: Response): Promise<void> {
        const product_type = req.query.product_type as ProductType;
        await ProductService.getAllProducts(product_type)
            .then((value) => ApiResponse.success("Products fetched successfully", value))
            .catch((e) => ApiResponse.error(e))
    }

    static async deleteProductById(req: AuthRequest, res: Response): Promise<void> {
        const id = req.params.id;

        await ProductService.deletePreoductById(id)
            .then((value) => ApiResponse.success("Product deleted successfully", value))
            .catch((error) => ApiResponse.error(error))
    }

    static async updateProductById(req: AuthRequest, res: Response): Promise<void> {
        const items = req.body;
        const id = req.params.id;

        await ProductService.updateProductById(id, items)
            .then((value) => ApiResponse.success("Product updated successfully", value))
            .catch((e) => ApiResponse.error(e));
    }


}