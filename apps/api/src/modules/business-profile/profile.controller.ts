import { Controller, Get, Put, Patch, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ProfileService } from './profile.service';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';
import {
  UpdateProfileDto,
  UpdateOperatingHoursDto,
  UpdateSocialLinksDto,
} from './dto/update-profile.dto';

@ApiTags('Business Profile')
@ApiBearerAuth()
@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get()
  getProfile(@CurrentTenant() tenantId: string) {
    return this.profileService.getProfile(tenantId);
  }

  @Put()
  updateProfile(@CurrentTenant() tenantId: string, @Body() dto: UpdateProfileDto) {
    return this.profileService.updateProfile(tenantId, dto);
  }

  @Patch('operating-hours')
  updateOperatingHours(@CurrentTenant() tenantId: string, @Body() dto: UpdateOperatingHoursDto) {
    return this.profileService.updateOperatingHours(tenantId, dto);
  }

  @Patch('social-links')
  updateSocialLinks(@CurrentTenant() tenantId: string, @Body() dto: UpdateSocialLinksDto) {
    return this.profileService.updateSocialLinks(tenantId, dto);
  }
}
