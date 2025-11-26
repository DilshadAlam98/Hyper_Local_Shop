
import { Request, Response, NextFunction } from "express"
import { ApiResponse } from "../utils/apiResponse";
import { HelperUtils } from "../utils/helper";
import { TokenPayload } from "../interfaces/jwt.payload";


export const userRole = (req: Request, res: Response, next: NextFunction) => {


    const authorization = req.headers.authorization;


    if (!authorization) {
        if (!authorization || !authorization.startsWith('Bearer ')) {
            res.status(401).json({
                success: false,
                message: "Your are not authorises to access the apis, please authorised and try again."
            })
            return;
        }
    }

    const token = authorization?.split(" ")[1];

    const decoded: TokenPayload = HelperUtils.verifyAccessToken(token!);

    if (decoded.role.toLocaleLowerCase() !== "user") {
        res.status(401).json({
            success: false,
            message: "You are not authorised to place order"
        })
        return;
    }
    next();
}