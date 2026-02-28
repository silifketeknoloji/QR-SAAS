import { Module } from '@nestjs/common';
import { QrController } from './qr.controller';
import { QrService } from './qr.service';
import { QrTrackerController } from './qr-tracker.controller';
import { QrTrackerService } from './qr-tracker.service';

@Module({
  controllers: [QrController, QrTrackerController],
  providers: [QrService, QrTrackerService],
  exports: [QrService],
})
export class QrModule {}
