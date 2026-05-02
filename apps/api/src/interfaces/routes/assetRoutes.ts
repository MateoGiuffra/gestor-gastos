import { Router } from "express";
import { AssetService } from "../../services/AssetService";
import { AssetController } from "../controllers/AssetController";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

const assetService = new AssetService();
const assetController = new AssetController(assetService);

// DEPRECATED: This endpoint is no longer used by the web application.
// The icons are now loaded locally from the web app's assets.
// This endpoint will be removed in a future version.
router.get("/icons", authMiddleware, assetController.getIcons);

export default router;
