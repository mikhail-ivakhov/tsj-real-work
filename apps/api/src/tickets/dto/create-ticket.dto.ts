import { Type } from 'class-transformer';
import {
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import {
  ASSIGNEES,
  type Channel,
  CHANNELS,
  type Priority,
  PRIORITIES,
  type RequestStatus,
  REQUEST_STATUSES,
  type WorkType,
  WORK_TYPES,
} from '../ticket.constants';

export class CreateTicketDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  requester?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  acceptedBy?: string;

  @IsIn(CHANNELS)
  channel: Channel = 'Офис';

  @IsString()
  @MaxLength(1200)
  description!: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  building?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  entrance?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  apartment?: number;

  @IsOptional()
  @IsIn(WORK_TYPES)
  workType?: WorkType;

  @IsOptional()
  @IsIn(ASSIGNEES)
  assignee?: string;

  @IsIn(PRIORITIES)
  priority: Priority = 'Плановая';

  @IsIn(REQUEST_STATUSES)
  status: RequestStatus = 'Новая';

  @IsOptional()
  @IsString()
  @MaxLength(1200)
  comment?: string;

  @IsOptional()
  @IsString()
  @MaxLength(400)
  equipmentContractor?: string;

  @IsOptional()
  @IsString()
  @MaxLength(400)
  material?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  costs?: number;
}
