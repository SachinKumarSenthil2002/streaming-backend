import {
  Body,
  Controller,
  Get,
  Post,
  Res,
} from '@nestjs/common';

import type { Response } from 'express';

import { CreateDatumDto } from './dto/create-datum.dto';
import { DataService } from './data.service';

@Controller('data')
export class DataController {
  constructor(private readonly dataService: DataService) {}

  @Post()
  create(@Body() createDatumDto: CreateDatumDto) {
    return this.dataService.create(createDatumDto);
  }

  @Get()
  findAll() {
    return this.dataService.findAll();
  }

  @Get('stream')
  stream(@Res() res: Response) {
    return this.dataService.streamData(res);
  }
}