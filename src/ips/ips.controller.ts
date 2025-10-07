import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Query } from '@nestjs/common';
import { CreateIpDto } from './dto/create-ip.dto';
import { UpdateIpDto } from './dto/update-ip.dto';
import { UpdateIpStatusDto } from './dto/update-ip-status.dto';
import { Ip } from './entities/ip.entity';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { IpStatus } from '../common/enums/ip-status.enum';
import { IpsService } from './ips.service';

@ApiTags('ips')
@ApiBearerAuth('JWT-auth')
@Controller('ips')
export class IpsController {
  constructor(private readonly ipsService: IpsService) { }

  @Post()
  @ApiOperation({ summary: 'Create a new IP record' })
  @ApiBody({ type: CreateIpDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'IP record created successfully',
    type: Ip
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'IP address already exists'
  })
  create(@Body() createIpDto: CreateIpDto) {
    return this.ipsService.create(createIpDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all IP records' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of IP records',
    type: [Ip]
  })
  findAll() {
    return this.ipsService.findAll();
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete IP record by ID' })
  @ApiParam({ name: 'id', description: 'IP record ID', type: 'number' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'IP record deleted successfully'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'IP record not found'
  })
  remove(@Param('id') id: string) {
    return this.ipsService.remove(+id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update IP status' })
  @ApiParam({ name: 'id', description: 'IP record ID', type: 'number' })
  @ApiBody({ type: UpdateIpStatusDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'IP status updated successfully',
    type: Ip
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'IP record not found'
  })
  updateStatus(@Param('id') id: string, @Body() updateStatusDto: UpdateIpStatusDto) {
    return this.ipsService.updateStatus(+id, updateStatusDto);
  }

}
