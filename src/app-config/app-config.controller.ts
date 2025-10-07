import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common';
import { AppConfigService } from './app-config.service';
import { CreateAppConfigDto } from './dto/create-app-config.dto';
import { UpdateAppConfigDto } from './dto/update-app-config.dto';
import { AppConfig } from './entities/app-config.entity';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('app-config')
@ApiBearerAuth('JWT-auth')
@Controller('app-config')
export class AppConfigController {
  constructor(private readonly appConfigService: AppConfigService) { }

  @Post()
  @ApiOperation({ summary: 'Create a new app configuration' })
  @ApiBody({ type: CreateAppConfigDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'App configuration created successfully',
    type: AppConfig
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  create(@Body() createAppConfigDto: CreateAppConfigDto) {
    return this.appConfigService.create(createAppConfigDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all app configurations' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of all app configurations',
    type: [AppConfig]
  })
  findAll() {
    return this.appConfigService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get app configuration by ID' })
  @ApiParam({ name: 'id', description: 'App configuration ID', type: 'number' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'App configuration found',
    type: AppConfig
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'App configuration not found'
  })
  findOne(@Param('id') id: string) {
    return this.appConfigService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update app configuration by ID' })
  @ApiParam({ name: 'id', description: 'App configuration ID', type: 'number' })
  @ApiBody({ type: UpdateAppConfigDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'App configuration updated successfully',
    type: AppConfig
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'App configuration not found'
  })
  update(@Param('id') id: string, @Body() updateAppConfigDto: UpdateAppConfigDto) {
    return this.appConfigService.update(+id, updateAppConfigDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete app configuration by ID (soft delete)' })
  @ApiParam({ name: 'id', description: 'App configuration ID', type: 'number' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'App configuration deleted successfully'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'App configuration not found'
  })
  remove(@Param('id') id: string) {
    return this.appConfigService.remove(+id);
  }
}
