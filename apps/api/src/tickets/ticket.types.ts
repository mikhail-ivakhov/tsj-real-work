import type {
  Channel,
  Priority,
  RequestStatus,
  WorkType,
} from './ticket.constants';

export type TicketPhoto = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
  url: string;
};

export type ServiceRequest = {
  id: string;
  number: number;
  createdAt: string;
  requestDate: string;
  requestTime?: string;
  requester?: string;
  acceptedBy?: string;
  channel: Channel;
  description: string;
  building?: number;
  entrance?: number;
  apartment?: number;
  workType?: WorkType;
  assignee?: string;
  priority: Priority;
  status: RequestStatus;
  comment?: string;
  equipmentContractor?: string;
  material?: string;
  closedDate?: string;
  closedTime?: string;
  closedBy?: string;
  costs?: number;
  slaDueAt: string;
  photos: TicketPhoto[];
};
