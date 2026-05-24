import { Request, Response, NextFunction } from "express";
import { AssetService } from "../../services/AssetService";
import { HTTP_STATUS } from "../../constants/errorCodes";
import { RESPONSE_STATUS } from "../../constants/auth";

export class AssetController {
  constructor(private readonly assetService: AssetService) {}

  public getIcons = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const icons = this.assetService.getIconsRegistry();

      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: icons,
      });
    } catch (error) {
      next(error);
    }
  };
}
