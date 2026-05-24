import { Request, Response, NextFunction } from 'express';
import { SubeService } from '../../services/SubeService';
import { HTTP_STATUS } from '../../constants/errorCodes';
import { RESPONSE_STATUS } from '../../constants/auth';

export class SubeController {
  constructor(private readonly subeService: SubeService) {}

  public uploadPdf = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;

      if (!req.file) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          status: RESPONSE_STATUS.ERROR,
          message: 'No se envió ningún archivo PDF',
        });
      }

      const accountId = req.body.accountId;
      if (!accountId) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          status: RESPONSE_STATUS.ERROR,
          message: 'Debes seleccionar una cuenta',
        });
      }

      const result = await this.subeService.processPdf({
        pdfBuffer: req.file.buffer,
        fileName: req.file.originalname,
        userId: user.id,
        accountId,
      });

      return res.status(HTTP_STATUS.CREATED).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
