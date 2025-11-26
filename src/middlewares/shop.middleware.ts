import { Request, Response, NextFunction } from "express";
import { HelperUtils } from "../utils/helper";
import { TokenPayload } from "../interfaces/jwt.payload";
import { AppErrors } from "../errors/app.errors";


export const shoRole = (req: Request, res: Response, next: NextFunction) => {


    const authorization = req.headers.authorization;

    const token = authorization?.split(" ")[1];

    const decoded: TokenPayload = HelperUtils.verifyAccessToken(token!);

    if (decoded.role.toLocaleLowerCase() !== "shop") {
        res.json({
            success: false,
            message: "You ar nto authorized, Please check with the Admin"
        })
        return;
    }
    next()

}