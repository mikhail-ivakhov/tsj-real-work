export const workTypes = [
  "Сантехника",
  "Электрика",
  "Уборка",
  "Покраска",
  "Плиточные",
  "Сантехник+электрик",
  "Ремонт",
] as const;

export const requestStatuses = [
  "Новая",
  "Назначена",
  "В работе",
  "Отложено",
  "Срочно",
  "Просрочена",
  "Завершено",
] as const;

export const priorities = ["Плановая", "Повышенная", "Аварийная"] as const;

export const channels = ["Офис", "Телефон", "Web App", "Обход"] as const;

export const assignees = [
  "Сантехник",
  "Электрик",
  "Плотник",
  "Дворники",
  "Сервис-менеджер",
  "Королев лифт",
] as const;

export const acceptedBy = ["Елена", "Надежда", "Юлия", "Михаил"] as const;

export type WorkType = (typeof workTypes)[number];
export type RequestStatus = (typeof requestStatuses)[number];
export type Priority = (typeof priorities)[number];
export type Channel = (typeof channels)[number];

export type RequestPhoto = {
  id: string;
  name: string;
  url: string;
  size: number;
  uploadedAt: string;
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
  photos: RequestPhoto[];
};

export type RequestForm = {
  requester: string;
  acceptedBy: string;
  channel: Channel;
  description: string;
  building: string;
  entrance: string;
  apartment: string;
  workType: WorkType;
  assignee: string;
  priority: Priority;
  status: RequestStatus;
  comment: string;
  equipmentContractor: string;
  material: string;
  costs: string;
};

export const defaultRequestForm: RequestForm = {
  requester: "",
  acceptedBy: "Надежда",
  channel: "Офис",
  description: "",
  building: "",
  entrance: "",
  apartment: "",
  workType: "Ремонт",
  assignee: "Сервис-менеджер",
  priority: "Плановая",
  status: "Новая",
  comment: "",
  equipmentContractor: "",
  material: "",
  costs: "",
};

export const initialRequests: ServiceRequest[] = [
  {
    id: "req-517-a",
    number: 517,
    createdAt: "2026-06-17T06:30:00.000Z",
    requestDate: "2019-12-04",
    requestTime: "21:30",
    requester: "Иванов Иван Иванович",
    acceptedBy: "Елена",
    channel: "Офис",
    description:
      "Заделать швы в местах примыкания кровельного материала и кирпичной кладки",
    building: 2,
    entrance: 3,
    apartment: 3,
    workType: "Сантехника",
    assignee: "Плотник",
    priority: "Повышенная",
    status: "В работе",
    comment: "на лето 2022",
    equipmentContractor: "вышка",
    material: "герметик",
    slaDueAt: "2026-06-17T07:00:00.000Z",
    photos: [],
  },
  {
    id: "req-2",
    number: 2,
    createdAt: "2026-06-17T05:45:00.000Z",
    requestDate: "2020-01-10",
    requester: "Размахов",
    acceptedBy: "Надежда",
    channel: "Телефон",
    description: "Фасад рушится выше 4 этажа",
    building: 2,
    entrance: 3,
    apartment: 45,
    workType: "Ремонт",
    assignee: "Плотник",
    priority: "Аварийная",
    status: "Срочно",
    comment: "на 2022г.",
    equipmentContractor: "вышка",
    material: "Штукатурка, белая краска",
    slaDueAt: "2026-06-17T06:15:00.000Z",
    photos: [],
  },
  {
    id: "req-331",
    number: 331,
    createdAt: "2026-06-16T13:10:00.000Z",
    requestDate: "2020-07-30",
    acceptedBy: "Надежда",
    channel: "Обход",
    description: "Покраска газовых труб",
    workType: "Покраска",
    assignee: "Плотник",
    priority: "Плановая",
    status: "Завершено",
    comment: "на 2022г.",
    material: "Краска по металлу и ржавчине, масляная краска",
    closedDate: "2022-04-20",
    closedBy: "Михаил",
    slaDueAt: "2026-06-18T13:10:00.000Z",
    photos: [
      {
        id: "photo-331-1",
        name: "gaz-pipes-after.jpg",
        url: "https://picsum.photos/seed/gaz-pipes-after/640/420",
        size: 284110,
        uploadedAt: "2026-06-16T14:25:00.000Z",
      },
    ],
  },
  {
    id: "req-579",
    number: 579,
    createdAt: "2026-06-16T08:20:00.000Z",
    requestDate: "2020-11-06",
    requester: "Бурнакина",
    acceptedBy: "Надежда",
    channel: "Офис",
    description: "Приклеить плитку на фасаде",
    building: 9,
    apartment: 2,
    workType: "Плиточные",
    assignee: "Плотник",
    priority: "Плановая",
    status: "Отложено",
    comment: "на осень 2021, закупка материала",
    closedDate: "2022-04-20",
    slaDueAt: "2026-06-20T08:20:00.000Z",
    photos: [],
  },
  {
    id: "req-235",
    number: 235,
    createdAt: "2026-06-15T10:15:00.000Z",
    requestDate: "2021-04-06",
    acceptedBy: "Надежда",
    channel: "Офис",
    description: "Оттереть кнопки в лифте",
    building: 3,
    entrance: 1,
    workType: "Ремонт",
    assignee: "Королев лифт",
    priority: "Повышенная",
    status: "Завершено",
    comment:
      "Кнопки в хорошем состоянии, панель на замену. Выгоднее найти шлифовщика нержавейки",
    equipmentContractor: "Королев лифт",
    slaDueAt: "2026-06-16T10:15:00.000Z",
    photos: [
      {
        id: "photo-235-1",
        name: "lift-panel-before.jpg",
        url: "https://picsum.photos/seed/lift-panel-before/640/420",
        size: 198240,
        uploadedAt: "2026-06-15T11:40:00.000Z",
      },
      {
        id: "photo-235-2",
        name: "lift-panel-after.jpg",
        url: "https://picsum.photos/seed/lift-panel-after/640/420",
        size: 211905,
        uploadedAt: "2026-06-15T13:05:00.000Z",
      },
    ],
  },
  {
    id: "req-612",
    number: 612,
    createdAt: "2026-06-14T09:05:00.000Z",
    requestDate: "2021-09-28",
    requester: "Шлыков Алексей",
    acceptedBy: "Надежда",
    channel: "Телефон",
    description: "Покрасить входные двери в подъезды специальной премиальной краской",
    building: 2,
    entrance: 2,
    apartment: 20,
    workType: "Покраска",
    assignee: "Плотник",
    priority: "Плановая",
    status: "Просрочена",
    comment: "отложено до весны",
    material: "Краска для дерева на 60м2, для металла и каркаса 10м2",
    costs: 20000,
    slaDueAt: "2026-06-15T09:05:00.000Z",
    photos: [],
  },
];

export function formatAddress(request: ServiceRequest) {
  const parts = [
    request.building ? `стр. ${request.building}` : undefined,
    request.entrance ? `под. ${request.entrance}` : undefined,
    request.apartment ? `кв. ${request.apartment}` : undefined,
  ].filter(Boolean);

  return parts.length ? parts.join(", ") : "МОП / территория";
}

export function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${Math.round(size / 1024)} КБ`;
  }

  return `${(size / 1024 / 1024).toFixed(1)} МБ`;
}

export function createRequestFromForm(
  form: RequestForm,
  photos: RequestPhoto[],
  nextNumber: number,
): ServiceRequest {
  const now = new Date();
  const slaMinutes = form.priority === "Аварийная" ? 30 : 24 * 60;

  return {
    id: `req-${crypto.randomUUID()}`,
    number: nextNumber,
    createdAt: now.toISOString(),
    requestDate: now.toISOString().slice(0, 10),
    requestTime: now.toTimeString().slice(0, 5),
    requester: form.requester || undefined,
    acceptedBy: form.acceptedBy || undefined,
    channel: form.channel,
    description: form.description,
    building: form.building ? Number(form.building) : undefined,
    entrance: form.entrance ? Number(form.entrance) : undefined,
    apartment: form.apartment ? Number(form.apartment) : undefined,
    workType: form.workType,
    assignee: form.assignee || undefined,
    priority: form.priority,
    status: form.status,
    comment: form.comment || undefined,
    equipmentContractor: form.equipmentContractor || undefined,
    material: form.material || undefined,
    costs: form.costs ? Number(form.costs) : undefined,
    slaDueAt: new Date(now.getTime() + slaMinutes * 60_000).toISOString(),
    photos,
  };
}
