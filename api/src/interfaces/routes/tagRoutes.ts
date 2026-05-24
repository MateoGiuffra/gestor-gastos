import { Router } from "express";
import { TagController } from "../controllers/TagController";
import { TagService } from "../../services/TagService";
import { PrismaTagRepository } from "../../infra/repositories/PrismaTagRepository";
import { authMiddleware } from "../middleware/authMiddleware";

const router: Router = Router();

const tagRepository = new PrismaTagRepository();
const tagService = new TagService(tagRepository);
const tagController = new TagController(tagService);

router.get("/", authMiddleware, tagController.getTags);

export default router;
