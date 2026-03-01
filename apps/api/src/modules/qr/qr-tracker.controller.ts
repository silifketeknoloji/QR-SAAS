import { Controller, Get, Param, Query, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { QrTrackerService } from './qr-tracker.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('QR Tracking')
@Controller('track')
export class QrTrackerController {
  constructor(private trackerService: QrTrackerService) {}

  @Public()
  @Get(':code')
  async track(
    @Param('code') code: string,
    @Query('t') tableNumber: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || req.ip;
    const userAgent = req.headers['user-agent'];

    const result = await this.trackerService.trackScan(code, {
      ip,
      userAgent,
      tableNumber,
    });

    if (!result) {
      return res.status(404).json({ message: 'QR kod bulunamadi' });
    }

    // Redirect to public menu with tenant slug
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const menuUrl = `${appUrl}/m/${result.tenantSlug}${tableNumber ? `?t=${tableNumber}` : ''}`;
    return res.redirect(302, menuUrl);
  }
}
