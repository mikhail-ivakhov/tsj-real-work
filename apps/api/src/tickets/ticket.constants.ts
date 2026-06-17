export const WORK_TYPES = [
  'Сантехника',
  'Электрика',
  'Уборка',
  'Покраска',
  'Плиточные',
  'Сантехник+электрик',
  'Ремонт',
] as const;

export const REQUEST_STATUSES = [
  'Новая',
  'Назначена',
  'В работе',
  'Отложено',
  'Срочно',
  'Просрочена',
  'Завершено',
] as const;

export const PRIORITIES = ['Плановая', 'Повышенная', 'Аварийная'] as const;

export const CHANNELS = ['Офис', 'Телефон', 'Web App', 'Обход'] as const;

export const ASSIGNEES = [
  'Сантехник',
  'Электрик',
  'Плотник',
  'Дворники',
  'Сервис-менеджер',
  'Королев лифт',
] as const;

export const ACCEPTED_BY = ['Елена', 'Надежда', 'Юлия', 'Михаил'] as const;

export type WorkType = (typeof WORK_TYPES)[number];
export type RequestStatus = (typeof REQUEST_STATUSES)[number];
export type Priority = (typeof PRIORITIES)[number];
export type Channel = (typeof CHANNELS)[number];
