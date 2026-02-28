import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { generateRandomCode } from '@qrmenu/utils';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

@Injectable()
export class UploadsService {
  constructor(private prisma: PrismaService) {}

  async uploadImage(
    tenantId: string,
    file: { originalname: string; mimetype: string; size: number; buffer: Buffer },
  ) {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(
        'Desteklenmeyen dosya formati. JPEG, PNG, WebP veya GIF kullanin.',
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new BadRequestException("Dosya boyutu 5MB'dan buyuk olamaz");
    }

    const ext = file.originalname.split('.').pop();
    const filename = `${generateRandomCode(16)}.${ext}`;
    const storagePath = `uploads/${tenantId}/${filename}`;

    // TODO: Upload to R2 when configured
    // For now, just record the asset metadata
    const asset = await this.prisma.asset.create({
      data: {
        tenantId,
        filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        sizeBytes: file.size,
        storagePath,
      },
    });

    return {
      id: asset.id,
      url: `${process.env.R2_PUBLIC_URL || '/uploads'}/${storagePath}`,
      filename: asset.filename,
      mimeType: asset.mimeType,
      sizeBytes: asset.sizeBytes,
    };
  }

  async deleteAsset(tenantId: string, id: string) {
    const asset = await this.prisma.asset.findFirst({
      where: { id, tenantId },
    });
    if (!asset) {
      throw new BadRequestException('Dosya bulunamadi');
    }

    // TODO: Delete from R2
    await this.prisma.asset.delete({ where: { id } });
    return { message: 'Dosya silindi' };
  }
}
