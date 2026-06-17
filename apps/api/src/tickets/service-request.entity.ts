import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import type {
  Channel,
  Priority,
  RequestStatus,
  WorkType,
} from './ticket.constants';
import type { TicketPhoto } from './ticket.types';

@Entity('service_requests')
export class ServiceRequestEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  number!: number;

  @Column({ type: 'timestamptz' })
  createdAt!: Date;

  @Column({ type: 'date' })
  requestDate!: string;

  @Column({ nullable: true })
  requestTime?: string;

  @Column({ nullable: true })
  requester?: string;

  @Column({ nullable: true })
  acceptedBy?: string;

  @Column()
  channel!: Channel;

  @Column({ type: 'text' })
  description!: string;

  @Column({ nullable: true })
  building?: number;

  @Column({ nullable: true })
  entrance?: number;

  @Column({ nullable: true })
  apartment?: number;

  @Column({ nullable: true })
  workType?: WorkType;

  @Column({ nullable: true })
  assignee?: string;

  @Column()
  priority!: Priority;

  @Column()
  status!: RequestStatus;

  @Column({ type: 'text', nullable: true })
  comment?: string;

  @Column({ nullable: true })
  equipmentContractor?: string;

  @Column({ nullable: true })
  material?: string;

  @Column({ type: 'date', nullable: true })
  closedDate?: string;

  @Column({ nullable: true })
  closedTime?: string;

  @Column({ nullable: true })
  closedBy?: string;

  @Column({ type: 'numeric', nullable: true })
  costs?: number;

  @Column({ type: 'timestamptz' })
  slaDueAt!: Date;

  @Column({ type: 'jsonb', default: [] })
  photos!: TicketPhoto[];
}
