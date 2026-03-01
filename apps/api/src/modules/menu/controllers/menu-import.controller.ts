import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { MenuImportService, ParsedMenuResult } from '../services/menu-import.service';
import { CurrentTenant } from '../../../common/decorators/current-tenant.decorator';

@ApiTags('Menu Import')
@ApiBearerAuth()
@Controller('menu')
export class MenuImportController {
  constructor(private menuImportService: MenuImportService) {}

  @Post('import-from-image')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  async importFromImage(
    @UploadedFile() file: any,
  ) {
    if (!file) {
      throw new BadRequestException('Gorsel dosyasi gerekli');
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.mimetype)) {
      throw new BadRequestException('Desteklenmeyen dosya formati. JPEG, PNG, WebP veya GIF kullanin.');
    }

    if (file.size > 10 * 1024 * 1024) {
      throw new BadRequestException('Dosya boyutu 10MB\'yi asamaz');
    }

    return this.menuImportService.parseMenuImage(file.buffer, file.mimetype);
  }

  @Post('import-bulk')
  async importBulk(
    @CurrentTenant() tenantId: string,
    @Body() body: ParsedMenuResult,
  ) {
    if (!body.categories || !Array.isArray(body.categories) || body.categories.length === 0) {
      throw new BadRequestException('En az bir kategori gerekli');
    }

    return this.menuImportService.bulkImport(tenantId, body);
  }
}
