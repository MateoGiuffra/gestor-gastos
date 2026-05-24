import { Request, Response } from 'express';
import { SubeService } from '../../services/SubeService';
import { asyncHandler } from '../../lib/asyncHandler';
import { BadRequestException } from '../../domain/exceptions/HttpExceptions';

export class SubeController {
  constructor(private readonly subeService: SubeService) {}

  public uploadPdf = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;

    if (!req.file) {
      throw new BadRequestException('No se envió ningún archivo PDF');
    }

    const accountId = req.body.accountId;
    if (!accountId) {
      throw new BadRequestException('Debes seleccionar una cuenta');
    }

    const result = await this.subeService.processPdf({
      pdfBuffer: req.file.buffer,
      fileName: req.file.originalname,
      userId: user.id,
      accountId,

    });

    return res.status(201).json(result);
  });
}
