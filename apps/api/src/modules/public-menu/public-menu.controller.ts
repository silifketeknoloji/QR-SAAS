import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PublicMenuService } from './public-menu.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Public Menu')
@Controller('public')
export class PublicMenuController {
  constructor(private publicMenuService: PublicMenuService) {}

  @Public()
  @Get('sitemap-slugs')
  getSitemapSlugs() {
    return this.publicMenuService.getActiveSlugs();
  }

  @Public()
  @Get(':slug/menu')
  getFullMenu(@Param('slug') slug: string) {
    return this.publicMenuService.getFullMenu(slug);
  }

  @Public()
  @Get(':slug/info')
  getBusinessInfo(@Param('slug') slug: string) {
    return this.publicMenuService.getBusinessInfo(slug);
  }

  @Public()
  @Get(':slug/template')
  getActiveTemplate(@Param('slug') slug: string) {
    return this.publicMenuService.getActiveTemplate(slug);
  }
}
