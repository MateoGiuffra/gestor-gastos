import { Router } from "express";
import { AssetService } from "../../services/AssetService";
import { AssetController } from "../controllers/AssetController";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

const assetService = new AssetService();
const assetController = new AssetController(assetService);

router.get("/icons", authMiddleware, assetController.getIcons);

export default router;
