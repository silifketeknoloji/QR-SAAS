import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { RedisService } from '../../../cache/redis.service';
import { CacheKeys } from '../../../common/constants/cache-keys';
import Anthropic from '@anthropic-ai/sdk';

interface ParsedProduct {
  name: string;
  description?: string;
  price: number;
}

interface ParsedCategory {
  name: string;
  products: ParsedProduct[];
}

export interface ParsedMenuResult {
  categories: ParsedCategory[];
}

@Injectable()
export class MenuImportService {
  private readonly logger = new Logger(MenuImportService.name);
  private anthropic: Anthropic | null = null;

  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (apiKey) {
      this.anthropic = new Anthropic({ apiKey });
    }
  }

  async parseMenuImage(imageBuffer: Buffer, mimeType: string): Promise<ParsedMenuResult> {
    if (!this.anthropic) {
      throw new Error('ANTHROPIC_API_KEY ortam degiskeni tanimlanmamis');
    }

    const base64 = imageBuffer.toString('base64');
    const mediaType = (mimeType || 'image/jpeg') as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp';

    try {
      const response = await this.anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mediaType,
                  data: base64,
                },
              },
              {
                type: 'text',
                text: `Bu bir restoran/kafe menüsü fotoğrafıdır. Lütfen menüdeki tüm kategorileri, ürünleri, açıklamaları ve fiyatları çıkar.

KURALLAR:
- Fiyatları sayı olarak yaz (TL sembolü veya virgüllü format kullanma)
- Eğer fiyat "45,00 TL" veya "45 ₺" ise, sadece 45 yaz
- Eğer fiyat "12.50" veya "12,50" ise 12.5 yaz
- Açıklama yoksa description alanını boş bırak
- Kategorileri mantıklı şekilde grupla

SADECE aşağıdaki JSON formatında yanıt ver, başka hiçbir metin ekleme:

{
  "categories": [
    {
      "name": "Kategori Adi",
      "products": [
        { "name": "Urun Adi", "description": "Aciklama", "price": 45 },
        { "name": "Urun Adi 2", "price": 30 }
      ]
    }
  ]
}`,
              },
            ],
          },
        ],
      });

      const textBlock = response.content.find((block) => block.type === 'text');
      if (!textBlock || textBlock.type !== 'text') {
        throw new Error('AI yanitinda metin bulunamadi');
      }

      // JSON'u parse et - bazen AI markdown code block icinde dondurur
      let jsonStr = textBlock.text.trim();
      const codeBlockMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (codeBlockMatch) {
        jsonStr = codeBlockMatch[1]!.trim();
      }

      const parsed: ParsedMenuResult = JSON.parse(jsonStr);

      // Dogrulama
      if (!parsed.categories || !Array.isArray(parsed.categories)) {
        return { categories: [] };
      }

      // Fiyatlari temizle
      for (const cat of parsed.categories) {
        if (!cat.products) cat.products = [];
        for (const prod of cat.products) {
          if (typeof prod.price === 'string') {
            prod.price = parseFloat(String(prod.price).replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;
          }
        }
      }

      return parsed;
    } catch (error: any) {
      this.logger.error('Menu parse hatasi:', error.message);
      if (error instanceof SyntaxError) {
        throw new Error('AI yanitı JSON formatinda degil. Lütfen daha net bir menu fotografi deneyin.');
      }
      throw error;
    }
  }

  async bulkImport(tenantId: string, data: ParsedMenuResult) {
    const result = await this.prisma.$transaction(async (tx) => {
      const createdCategories: any[] = [];

      // Mevcut en yüksek sortOrder'ı bul
      const lastCategory = await tx.category.findFirst({
        where: { tenantId, deletedAt: null },
        orderBy: { sortOrder: 'desc' },
        select: { sortOrder: true },
      });
      let catSortOrder = (lastCategory?.sortOrder ?? -1) + 1;

      for (const cat of data.categories) {
        const category = await tx.category.create({
          data: {
            tenantId,
            name: { tr: cat.name },
            sortOrder: catSortOrder++,
            isVisible: true,
          },
        });

        let prodSortOrder = 0;
        const createdProducts: any[] = [];

        for (const prod of cat.products) {
          const product = await tx.product.create({
            data: {
              tenantId,
              categoryId: category.id,
              name: { tr: prod.name },
              description: prod.description ? { tr: prod.description } : undefined,
              price: prod.price,
              sortOrder: prodSortOrder++,
              isAvailable: true,
              isFeatured: false,
              tags: [],
            },
          });
          createdProducts.push(product);
        }

        createdCategories.push({
          ...category,
          products: createdProducts,
        });
      }

      return createdCategories;
    });

    await this.redis.del(CacheKeys.MENU_FULL(tenantId));
    return result;
  }
}
