import { Request, Response } from "express";
import { AssetService } from "../../services/AssetService";
import { asyncHandler } from "../../lib/asyncHandler";

export class AssetController {
  constructor(private readonly assetService: AssetService) {}

  public getIcons = asyncHandler(async (_req: Request, res: Response) => {
    const icons = this.assetService.getIconsRegistry();
    return res.json(icons);
  });
}
