import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import type { FastifyRequest } from 'fastify';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { TicketsService } from './tickets.service';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get('meta')
  getMeta() {
    return this.ticketsService.getMeta();
  }

  @Get()
  list(@Query('status') status?: string, @Query('search') search?: string) {
    return this.ticketsService.list({ status, search });
  }

  @Post()
  create(@Body() dto: CreateTicketDto) {
    return this.ticketsService.create(dto);
  }

  @Post(':id/photos')
  async attachPhoto(@Param('id') id: string, @Req() request: FastifyRequest) {
    const file = await request.file();

    if (!file) {
      throw new BadRequestException('Файл не передан');
    }

    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException('Можно прикреплять только изображения');
    }

    return this.ticketsService.attachPhoto(id, file);
  }
}
