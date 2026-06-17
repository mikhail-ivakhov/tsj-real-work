import { MultipartFile } from '@fastify/multipart';
import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { ASSIGNEES, REQUEST_STATUSES, WORK_TYPES } from './ticket.constants';
import { CreateTicketDto } from './dto/create-ticket.dto';
import type { ServiceRequest, TicketPhoto } from './ticket.types';

const seedRequests: ServiceRequest[] = [
  {
    id: 'req-517-a',
    number: 517,
    createdAt: '2026-06-17T06:30:00.000Z',
    requestDate: '2019-12-04',
    requestTime: '21:30',
    requester: 'Иванов Иван Иванович',
    acceptedBy: 'Елена',
    channel: 'Офис',
    description:
      'Заделать швы в местах примыкания кровельного материала и кирпичной кладки',
    building: 2,
    entrance: 3,
    apartment: 3,
    workType: 'Сантехника',
    assignee: 'Плотник',
    priority: 'Повышенная',
    status: 'В работе',
    comment: 'на лето 2022',
    equipmentContractor: 'вышка',
    material: 'герметик',
    slaDueAt: '2026-06-17T07:00:00.000Z',
    photos: [],
  },
  {
    id: 'req-2',
    number: 2,
    createdAt: '2026-06-17T05:45:00.000Z',
    requestDate: '2020-01-10',
    requester: 'Размахов',
    acceptedBy: 'Надежда',
    channel: 'Телефон',
    description: 'Фасад рушится выше 4 этажа',
    building: 2,
    entrance: 3,
    apartment: 45,
    workType: 'Ремонт',
    assignee: 'Плотник',
    priority: 'Аварийная',
    status: 'Срочно',
    comment: 'на 2022г.',
    equipmentContractor: 'вышка',
    material: 'Штукатурка, белая краска',
    slaDueAt: '2026-06-17T06:15:00.000Z',
    photos: [],
  },
  {
    id: 'req-331',
    number: 331,
    createdAt: '2026-06-16T13:10:00.000Z',
    requestDate: '2020-07-30',
    acceptedBy: 'Надежда',
    channel: 'Обход',
    description: 'Покраска газовых труб',
    workType: 'Покраска',
    assignee: 'Плотник',
    priority: 'Плановая',
    status: 'Завершено',
    comment: 'на 2022г.',
    material: 'Краска по металлу и ржавчине, масляная краска',
    closedDate: '2022-04-20',
    closedBy: 'Михаил',
    slaDueAt: '2026-06-18T13:10:00.000Z',
    photos: [
      {
        id: 'photo-331-1',
        name: 'gaz-pipes-after.jpg',
        mimeType: 'image/jpeg',
        size: 284110,
        uploadedAt: '2026-06-16T14:25:00.000Z',
        url: '/uploads/sample/gaz-pipes-after.jpg',
      },
    ],
  },
  {
    id: 'req-579',
    number: 579,
    createdAt: '2026-06-16T08:20:00.000Z',
    requestDate: '2020-11-06',
    requester: 'Бурнакина',
    acceptedBy: 'Надежда',
    channel: 'Офис',
    description: 'Приклеить плитку на фасаде',
    building: 9,
    apartment: 2,
    workType: 'Плиточные',
    assignee: 'Плотник',
    priority: 'Плановая',
    status: 'Отложено',
    comment: 'на осень 2021, закупка материала',
    closedDate: '2022-04-20',
    slaDueAt: '2026-06-20T08:20:00.000Z',
    photos: [],
  },
];

@Injectable()
export class TicketsService {
  private readonly tickets = [...seedRequests];
  private nextNumber = 821;

  getMeta() {
    return {
      workTypes: WORK_TYPES,
      statuses: REQUEST_STATUSES,
      assignees: ASSIGNEES,
      priorities: ['Плановая', 'Повышенная', 'Аварийная'],
      channels: ['Офис', 'Телефон', 'Web App', 'Обход'],
      acceptedBy: ['Елена', 'Надежда', 'Юлия', 'Михаил'],
    };
  }

  list(filters: { status?: string; search?: string }) {
    const search = filters.search?.trim().toLowerCase();

    return this.tickets.filter((ticket) => {
      const matchesStatus = filters.status
        ? ticket.status === filters.status
        : true;
      const matchesSearch = search
        ? [
            ticket.number,
            ticket.requester,
            ticket.description,
            ticket.assignee,
            ticket.workType,
            ticket.material,
          ]
            .join(' ')
            .toLowerCase()
            .includes(search)
        : true;

      return matchesStatus && matchesSearch;
    });
  }

  create(dto: CreateTicketDto) {
    const now = new Date();
    const slaMinutes = dto.priority === 'Аварийная' ? 30 : 24 * 60;
    const ticket: ServiceRequest = {
      id: randomUUID(),
      number: this.nextNumber++,
      createdAt: now.toISOString(),
      requestDate: now.toISOString().slice(0, 10),
      requestTime: now.toTimeString().slice(0, 5),
      requester: dto.requester,
      acceptedBy: dto.acceptedBy,
      channel: dto.channel,
      description: dto.description,
      building: dto.building,
      entrance: dto.entrance,
      apartment: dto.apartment,
      workType: dto.workType,
      assignee: dto.assignee,
      priority: dto.priority,
      status: dto.status,
      comment: dto.comment,
      equipmentContractor: dto.equipmentContractor,
      material: dto.material,
      costs: dto.costs,
      slaDueAt: new Date(now.getTime() + slaMinutes * 60_000).toISOString(),
      photos: [],
    };

    this.tickets.unshift(ticket);
    return ticket;
  }

  async attachPhoto(id: string, file: MultipartFile) {
    const ticket = this.getById(id);
    const buffer = await file.toBuffer();
    const extension =
      extname(file.filename) || this.extensionFor(file.mimetype);
    const storedName = `${randomUUID()}${extension}`;
    const uploadDir = join(process.cwd(), 'uploads', 'tickets', ticket.id);

    await mkdir(uploadDir, { recursive: true });
    await writeFile(join(uploadDir, storedName), buffer);

    const photo: TicketPhoto = {
      id: randomUUID(),
      name: file.filename,
      mimeType: file.mimetype,
      size: buffer.length,
      uploadedAt: new Date().toISOString(),
      url: `/uploads/tickets/${ticket.id}/${storedName}`,
    };

    ticket.photos.push(photo);
    return ticket;
  }

  private getById(id: string) {
    const ticket = this.tickets.find((item) => item.id === id);

    if (!ticket) {
      throw new NotFoundException('Заявка не найдена');
    }

    return ticket;
  }

  private extensionFor(mimeType: string) {
    if (mimeType === 'image/png') {
      return '.png';
    }

    if (mimeType === 'image/webp') {
      return '.webp';
    }

    return '.jpg';
  }
}
