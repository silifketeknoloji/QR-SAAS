import { Controller, Post, Delete, Param, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { UploadsService } from './uploads.service';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';

@ApiTags('Uploads')
@ApiBearerAuth()
@Controller('uploads')
export class UploadsController {
  constructor(private uploadsService: UploadsService) {}

  @Post('image')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  uploadImage(@CurrentTenant() tenantId: string, @UploadedFile() file: any) {
    return this.uploadsService.uploadImage(tenantId, file);
  }

  @Delete(':id')
  deleteAsset(@CurrentTenant() tenantId: string, @Param('id') id: string) {
    return this.uploadsService.deleteAsset(tenantId, id);
  }
}
