import { Request, Response } from "express";
import { TagService } from "../../services/TagService";
import { asyncHandler } from "../../lib/asyncHandler";

export class TagController {
  constructor(private readonly tagService: TagService) {}

  public getTags = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const tags = await this.tagService.getTags(user.id);
    return res.json(tags);
  });
}
