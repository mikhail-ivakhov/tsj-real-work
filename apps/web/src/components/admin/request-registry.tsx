"use client";

/* eslint-disable @next/next/no-img-element */

import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clock3,
  FileText,
  ImageIcon,
  ListFilter,
  PanelLeft,
  Plus,
  Search,
  Upload,
  Wrench,
  X,
} from "lucide-react";
import { type ReactNode, type RefObject, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Toaster } from "@/components/ui/sonner";
import {
  acceptedBy,
  assignees,
  channels,
  createRequestFromForm,
  defaultRequestForm,
  formatAddress,
  formatFileSize,
  initialRequests,
  priorities,
  requestStatuses,
  type Channel,
  type Priority,
  type RequestForm,
  type RequestPhoto,
  type RequestStatus,
  type ServiceRequest,
  type WorkType,
  workTypes,
} from "@/lib/service-requests";

const statusClass: Record<RequestStatus, string> = {
  Новая: "border-sky-200 bg-sky-50 text-sky-700",
  Назначена: "border-teal-200 bg-teal-50 text-teal-700",
  "В работе": "border-emerald-200 bg-emerald-50 text-emerald-700",
  Отложено: "border-zinc-200 bg-zinc-50 text-zinc-600",
  Срочно: "border-amber-200 bg-amber-50 text-amber-800",
  Просрочена: "border-red-200 bg-red-50 text-red-700",
  Завершено: "border-stone-200 bg-stone-50 text-stone-700",
};

const priorityClass: Record<Priority, string> = {
  Плановая: "text-zinc-600",
  Повышенная: "text-amber-700",
  Аварийная: "text-red-700",
};

function fieldId(name: keyof RequestForm) {
  return `request-${name}`;
}

export function RequestRegistry() {
  const [requests, setRequests] = useState<ServiceRequest[]>(initialRequests);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RequestStatus | "Все">("Все");
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<ServiceRequest | null>(null);
  const [form, setForm] = useState<RequestForm>(defaultRequestForm);
  const [photos, setPhotos] = useState<RequestPhoto[]>([]);
  const [formError, setFormError] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredRequests = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return requests.filter((request) => {
      const matchesStatus = status === "Все" || request.status === status;
      const matchesEmergency = emergencyOnly
        ? request.priority === "Аварийная" || request.status === "Срочно"
        : true;
      const matchesQuery = normalizedQuery
        ? [
            request.number,
            request.requester,
            request.description,
            request.workType,
            request.assignee,
            request.material,
            formatAddress(request),
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery)
        : true;

      return matchesStatus && matchesEmergency && matchesQuery;
    });
  }, [emergencyOnly, query, requests, status]);

  const stats = useMemo(() => {
    const active = requests.filter(
      (request) => !["Завершено", "Отложено"].includes(request.status),
    ).length;
    const emergency = requests.filter(
      (request) => request.priority === "Аварийная" || request.status === "Срочно",
    ).length;
    const overdue = requests.filter(
      (request) => request.status === "Просрочена",
    ).length;
    const withPhotos = requests.filter((request) => request.photos.length).length;

    return { active, emergency, overdue, withPhotos };
  }, [requests]);

  function updateForm<K extends keyof RequestForm>(key: K, value: RequestForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function resetForm() {
    setForm(defaultRequestForm);
    setPhotos([]);
    setFormError("");
  }

  function handleFiles(files: FileList | null) {
    if (!files?.length) {
      return;
    }

    const nextPhotos = Array.from(files)
      .filter((file) => file.type.startsWith("image/"))
      .map<RequestPhoto>((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        url: URL.createObjectURL(file),
        size: file.size,
        uploadedAt: new Date().toISOString(),
      }));

    setPhotos((current) => [...current, ...nextPhotos]);
  }

  function removePhoto(photoId: string) {
    setPhotos((current) => current.filter((photo) => photo.id !== photoId));
  }

  function handleCreate() {
    if (!form.description.trim()) {
      setFormError("Опишите причину обращения или задачу.");
      return;
    }

    const nextNumber = Math.max(...requests.map((request) => request.number)) + 1;
    const request = createRequestFromForm(form, photos, nextNumber);
    setRequests((current) => [request, ...current]);
    setCreateOpen(false);
    toast.success(`Заявка №${request.number} создана`);
    resetForm();
  }

  return (
    <div className="min-h-[100dvh] bg-[#f7f8f8] text-zinc-950">
      <Toaster position="top-right" richColors />
      <div className="grid min-h-[100dvh] grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="hidden border-r border-zinc-200 bg-white px-5 py-6 lg:block">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-md bg-emerald-900 text-white">
              <PanelLeft className="size-5" strokeWidth={1.8} />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">ТСЖ портал</p>
              <p className="text-xs text-zinc-500">Королевские сосны</p>
            </div>
          </div>
          <nav className="mt-10 space-y-1">
            {[
              ["Реестр заявок", FileText],
              ["Фотоархив", Camera],
              ["Исполнители", Wrench],
              ["SLA-контроль", Clock3],
            ].map(([label, Icon], index) => (
              <button
                key={label as string}
                className={`flex h-10 w-full items-center gap-3 rounded-md px-3 text-sm transition ${
                  index === 0
                    ? "bg-emerald-950 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
                type="button"
              >
                <Icon className="size-4" strokeWidth={1.8} />
                {label as string}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-5">
            <header className="flex flex-col gap-4 border-b border-zinc-200 pb-5 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-emerald-800">
                  <span className="h-px w-8 bg-emerald-800" />
                  Service Desk
                </div>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
                  Реестр заявок администратора
                </h1>
              </div>
              <Button
                className="h-11 gap-2 rounded-md bg-emerald-900 px-5 text-white hover:bg-emerald-800 active:translate-y-px"
                onClick={() => setCreateOpen(true)}
              >
                <Plus className="size-4" strokeWidth={1.8} />
                Создать заявку
              </Button>
            </header>

            <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <MetricCard
                icon={Wrench}
                label="Активные"
                value={stats.active}
                note="в работе и новые"
              />
              <MetricCard
                icon={AlertTriangle}
                label="Аварийные"
                value={stats.emergency}
                note="требуют реакции"
                tone="danger"
              />
              <MetricCard
                icon={Clock3}
                label="Просрочены"
                value={stats.overdue}
                note="эскалация SLA"
                tone="warning"
              />
              <MetricCard
                icon={Camera}
                label="С фото"
                value={stats.withPhotos}
                note="есть доказательная база"
              />
            </section>

            <section className="rounded-lg border border-zinc-200 bg-white shadow-[0_18px_50px_-35px_rgba(24,24,27,0.35)]">
              <div className="flex flex-col gap-3 border-b border-zinc-200 p-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex flex-1 flex-col gap-3 md:flex-row">
                  <div className="relative min-w-0 flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
                      strokeWidth={1.8}
                    />
                    <Input
                      className="h-10 rounded-md border-zinc-200 pl-9"
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Поиск по номеру, адресу, задаче, материалу"
                      value={query}
                    />
                  </div>
                  <Select
                    onValueChange={(value) =>
                      value && setStatus(value as RequestStatus | "Все")
                    }
                    value={status}
                  >
                    <SelectTrigger className="h-10 w-full rounded-md border-zinc-200 md:w-[190px]">
                      <SelectValue placeholder="Статус" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Все">Все статусы</SelectItem>
                      {requestStatuses.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <label className="flex h-10 items-center gap-3 rounded-md border border-zinc-200 px-3 text-sm text-zinc-700">
                  <Checkbox
                    checked={emergencyOnly}
                    onCheckedChange={(value) => setEmergencyOnly(Boolean(value))}
                  />
                  Только аварийные
                </label>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-zinc-50/80 hover:bg-zinc-50/80">
                      <TableHead className="w-[72px]">№</TableHead>
                      <TableHead>Задача</TableHead>
                      <TableHead className="w-[132px]">Объект</TableHead>
                      <TableHead>Вид</TableHead>
                      <TableHead>Исполнитель</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead className="w-[72px] text-right">Фото</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence initial={false}>
                      {filteredRequests.map((request, index) => (
                        <motion.tr
                          animate={{ opacity: 1, y: 0 }}
                          className="h-[76px] cursor-pointer border-b transition-colors hover:bg-emerald-50/40"
                          exit={{ opacity: 0, y: -6 }}
                          initial={{ opacity: 0, y: 8 }}
                          key={request.id}
                          layout
                          onClick={() => setSelected(request)}
                          transition={{
                            type: "spring",
                            stiffness: 160,
                            damping: 22,
                            delay: index * 0.025,
                          }}
                        >
                          <TableCell className="font-mono text-sm text-zinc-700">
                            #{request.number}
                          </TableCell>
                          <TableCell className="max-w-[330px]">
                            <div className="line-clamp-2 text-sm font-medium text-zinc-950">
                              {request.description}
                            </div>
                            <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                              <span>{request.channel}</span>
                              <span className="size-1 rounded-full bg-zinc-300" />
                              <span>{request.acceptedBy ?? "не назначен приемщик"}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-zinc-600">
                            {formatAddress(request)}
                          </TableCell>
                          <TableCell className="text-sm text-zinc-600">
                            {request.workType ?? "Не указано"}
                          </TableCell>
                          <TableCell>
                            <div className="text-sm text-zinc-800">
                              {request.assignee ?? "Не назначен"}
                            </div>
                            <div
                              className={`text-xs ${priorityClass[request.priority]}`}
                            >
                              {request.priority}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={`rounded-md border px-2.5 py-1 font-medium ${statusClass[request.status]}`}
                              variant="outline"
                            >
                              {request.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-700">
                              <ImageIcon className="size-3.5" strokeWidth={1.8} />
                              {request.photos.length}
                            </span>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>

              {!filteredRequests.length ? (
                <div className="flex min-h-48 flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                  <div className="flex size-12 items-center justify-center rounded-md bg-zinc-100 text-zinc-500">
                    <ListFilter className="size-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="font-medium text-zinc-900">Заявки не найдены</p>
                    <p className="mt-1 text-sm text-zinc-500">
                      Измените фильтр или создайте новую заявку вручную.
                    </p>
                  </div>
                </div>
              ) : null}
            </section>
          </div>
        </main>
      </div>

      <CreateRequestPanel
        fileInputRef={fileInputRef}
        form={form}
        formError={formError}
        onFiles={handleFiles}
        onOpenChange={(open) => {
          setCreateOpen(open);
          if (!open) {
            resetForm();
          }
        }}
        onPhotoRemove={removePhoto}
        onSubmit={handleCreate}
        onUpdate={updateForm}
        open={createOpen}
        photos={photos}
      />

      <RequestDetails request={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </div>
  );
}

type MetricCardProps = {
  icon: typeof Wrench;
  label: string;
  note: string;
  value: number;
  tone?: "default" | "warning" | "danger";
};

function MetricCard({
  icon: Icon,
  label,
  note,
  value,
  tone = "default",
}: MetricCardProps) {
  const toneClass = {
    default: "bg-emerald-50 text-emerald-800",
    warning: "bg-amber-50 text-amber-800",
    danger: "bg-red-50 text-red-700",
  }[tone];

  return (
    <Card className="rounded-lg border-zinc-200 bg-white shadow-none">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-zinc-600">{label}</CardTitle>
        <div className={`flex size-8 items-center justify-center rounded-md ${toneClass}`}>
          <Icon className="size-4" strokeWidth={1.8} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="font-mono text-3xl font-semibold tracking-tight">{value}</div>
        <p className="mt-1 text-xs text-zinc-500">{note}</p>
      </CardContent>
    </Card>
  );
}

type CreateRequestPanelProps = {
  fileInputRef: RefObject<HTMLInputElement | null>;
  form: RequestForm;
  formError: string;
  onFiles: (files: FileList | null) => void;
  onOpenChange: (open: boolean) => void;
  onPhotoRemove: (photoId: string) => void;
  onSubmit: () => void;
  onUpdate: <K extends keyof RequestForm>(key: K, value: RequestForm[K]) => void;
  open: boolean;
  photos: RequestPhoto[];
};

function CreateRequestPanel({
  fileInputRef,
  form,
  formError,
  onFiles,
  onOpenChange,
  onPhotoRemove,
  onSubmit,
  onUpdate,
  open,
  photos,
}: CreateRequestPanelProps) {
  if (!open) {
    return null;
  }

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/20 p-3 backdrop-blur-[2px] sm:p-5"
      initial={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) {
          onOpenChange(false);
        }
      }}
    >
      <motion.form
        animate={{ opacity: 1, x: 0 }}
        className="flex h-full w-full max-w-[920px] flex-col overflow-hidden rounded-lg bg-white shadow-[0_24px_80px_-30px_rgba(24,24,27,0.5)]"
        data-testid="create-request-panel"
        initial={{ opacity: 0, x: 32 }}
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        transition={{ type: "spring", stiffness: 180, damping: 24 }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Новая заявка</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Карточка обращения и фотофиксация.
            </p>
          </div>
          <button
            aria-label="Закрыть форму"
            className="flex size-8 items-center justify-center rounded-md text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            <X className="size-4" strokeWidth={1.8} />
          </button>
        </div>
        <ScrollArea className="min-h-0 flex-1">
            <div className="grid gap-6 px-6 py-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <Field label="Причина обращения / задача" name="description">
                  <Textarea
                    className="min-h-28 rounded-md"
                    id={fieldId("description")}
                    onChange={(event) => onUpdate("description", event.target.value)}
                    value={form.description}
                  />
                  {formError ? (
                    <p className="text-xs text-red-600">{formError}</p>
                  ) : null}
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Заявитель" name="requester">
                    <Input
                      id={fieldId("requester")}
                      onChange={(event) => onUpdate("requester", event.target.value)}
                      value={form.requester}
                    />
                  </Field>
                  <Field label="Заявку принял" name="acceptedBy">
                    <Select
                      onValueChange={(value) => onUpdate("acceptedBy", value ?? "")}
                      value={form.acceptedBy}
                    >
                      <SelectTrigger id={fieldId("acceptedBy")}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {acceptedBy.map((person) => (
                          <SelectItem key={person} value={person}>
                            {person}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Строение" name="building">
                    <Input
                      id={fieldId("building")}
                      inputMode="numeric"
                      onChange={(event) => onUpdate("building", event.target.value)}
                      value={form.building}
                    />
                  </Field>
                  <Field label="Подъезд" name="entrance">
                    <Input
                      id={fieldId("entrance")}
                      inputMode="numeric"
                      onChange={(event) => onUpdate("entrance", event.target.value)}
                      value={form.entrance}
                    />
                  </Field>
                  <Field label="Квартира" name="apartment">
                    <Input
                      id={fieldId("apartment")}
                      inputMode="numeric"
                      onChange={(event) => onUpdate("apartment", event.target.value)}
                      value={form.apartment}
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Вид работ" name="workType">
                    <Select
                      onValueChange={(value) =>
                        value && onUpdate("workType", value as WorkType)
                      }
                      value={form.workType}
                    >
                      <SelectTrigger id={fieldId("workType")}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {workTypes.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Исполнитель" name="assignee">
                    <Select
                      onValueChange={(value) => onUpdate("assignee", value ?? "")}
                      value={form.assignee}
                    >
                      <SelectTrigger id={fieldId("assignee")}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {assignees.map((person) => (
                          <SelectItem key={person} value={person}>
                            {person}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Статус" name="status">
                    <Select
                      onValueChange={(value) =>
                        value && onUpdate("status", value as RequestStatus)
                      }
                      value={form.status}
                    >
                      <SelectTrigger id={fieldId("status")}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {requestStatuses.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Приоритет" name="priority">
                    <Select
                      onValueChange={(value) =>
                        value && onUpdate("priority", value as Priority)
                      }
                      value={form.priority}
                    >
                      <SelectTrigger id={fieldId("priority")}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {priorities.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field label="Канал" name="channel">
                  <Select
                    onValueChange={(value) =>
                      value && onUpdate("channel", value as Channel)
                    }
                    value={form.channel}
                  >
                    <SelectTrigger id={fieldId("channel")}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {channels.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Комментарий" name="comment">
                  <Textarea
                    className="min-h-20 rounded-md"
                    id={fieldId("comment")}
                    onChange={(event) => onUpdate("comment", event.target.value)}
                    value={form.comment}
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Техника и подрядчики" name="equipmentContractor">
                    <Input
                      id={fieldId("equipmentContractor")}
                      onChange={(event) =>
                        onUpdate("equipmentContractor", event.target.value)
                      }
                      value={form.equipmentContractor}
                    />
                  </Field>
                  <Field label="Материал" name="material">
                    <Input
                      id={fieldId("material")}
                      onChange={(event) => onUpdate("material", event.target.value)}
                      value={form.material}
                    />
                  </Field>
                </div>

                <Field label="Затраты, руб." name="costs">
                  <Input
                    id={fieldId("costs")}
                    inputMode="decimal"
                    onChange={(event) => onUpdate("costs", event.target.value)}
                    value={form.costs}
                  />
                </Field>

                <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-zinc-900">Фото к заявке</p>
                      <p className="mt-1 text-xs leading-5 text-zinc-500">
                        Поддерживаются изображения до отправки карточки в работу.
                      </p>
                    </div>
                    <Button
                      className="gap-2 rounded-md"
                      onClick={() => fileInputRef.current?.click()}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      <Upload className="size-4" strokeWidth={1.8} />
                      Добавить
                    </Button>
                  </div>
                  <input
                    accept="image/*"
                    className="hidden"
                    multiple
                    onChange={(event) => onFiles(event.target.files)}
                    ref={fileInputRef}
                    type="file"
                  />
                  {photos.length ? (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {photos.map((photo) => (
                        <div
                          className="group relative overflow-hidden rounded-md border border-zinc-200 bg-white"
                          key={photo.id}
                        >
                          <img
                            alt={photo.name}
                            className="h-24 w-full object-cover"
                            src={photo.url}
                          />
                          <button
                            aria-label="Убрать фото"
                            className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-md bg-white/90 text-zinc-700 opacity-0 shadow-sm transition group-hover:opacity-100"
                            onClick={() => onPhotoRemove(photo.id)}
                            type="button"
                          >
                            <X className="size-4" strokeWidth={1.8} />
                          </button>
                          <div className="px-2 py-1.5 text-[11px] text-zinc-500">
                            {formatFileSize(photo.size)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </ScrollArea>
          <div className="flex flex-col-reverse gap-2 border-t border-zinc-200 bg-zinc-50 px-6 py-4 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Отмена
            </Button>
            <button
              className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg bg-emerald-900 px-2.5 text-sm font-medium whitespace-nowrap text-white transition-all hover:bg-emerald-800 active:translate-y-px"
              data-testid="create-request-submit"
              onClick={onSubmit}
              type="button"
            >
              Создать заявку
            </button>
          </div>
      </motion.form>
    </motion.div>
  );
}

type FieldProps = {
  children: ReactNode;
  label: string;
  name: keyof RequestForm;
};

function Field({ children, label, name }: FieldProps) {
  return (
    <div className="grid gap-2">
      <Label className="text-xs font-medium text-zinc-600" htmlFor={fieldId(name)}>
        {label}
      </Label>
      {children}
    </div>
  );
}

type RequestDetailsProps = {
  onOpenChange: (open: boolean) => void;
  request: ServiceRequest | null;
};

function RequestDetails({ onOpenChange, request }: RequestDetailsProps) {
  return (
    <AnimatePresence>
      {request ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-40 flex justify-end bg-zinc-950/10 p-3 backdrop-blur-[1px] sm:p-5"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) {
              onOpenChange(false);
            }
          }}
        >
          <motion.aside
            animate={{ opacity: 1, x: 0 }}
            className="relative h-full w-full max-w-[520px] overflow-y-auto rounded-lg border border-zinc-200 bg-white shadow-[0_24px_80px_-30px_rgba(24,24,27,0.45)]"
            exit={{ opacity: 0, x: 24 }}
            initial={{ opacity: 0, x: 32 }}
            onMouseDown={(event) => event.stopPropagation()}
            transition={{ type: "spring", stiffness: 180, damping: 24 }}
          >
            <div className="border-b border-zinc-200 px-6 py-5 text-left">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold tracking-tight">
                  Заявка #{request.number}
                </h2>
                <Badge
                  className={`rounded-md border px-2.5 py-1 font-medium ${
                    statusClass[request.status]
                  }`}
                  variant="outline"
                >
                  {request.status}
                </Badge>
              </div>
              <p className="text-sm leading-6 text-zinc-600">{request.description}</p>
              <button
                aria-label="Закрыть карточку"
                className="absolute right-5 top-5 flex size-8 items-center justify-center rounded-md text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                onClick={() => onOpenChange(false)}
                type="button"
              >
                <X className="size-4" strokeWidth={1.8} />
              </button>
            </div>
            <div className="space-y-6 px-6 py-5">
              <div className="grid grid-cols-2 gap-3">
                <Detail label="Объект" value={formatAddress(request)} />
                <Detail label="Канал" value={request.channel} />
                <Detail label="Вид работ" value={request.workType ?? "Не указано"} />
                <Detail label="Исполнитель" value={request.assignee ?? "Не назначен"} />
                <Detail label="Приоритет" value={request.priority} />
                <Detail
                  label="SLA до"
                  value={new Intl.DateTimeFormat("ru-RU", {
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    month: "short",
                  }).format(new Date(request.slaDueAt))}
                />
              </div>

              <Separator />

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-zinc-900">Рабочие поля</h3>
                <DetailBlock label="Заявитель" value={request.requester} />
                <DetailBlock label="Заявку принял" value={request.acceptedBy} />
                <DetailBlock label="Комментарий" value={request.comment} />
                <DetailBlock
                  label="Техника и подрядчики"
                  value={request.equipmentContractor}
                />
                <DetailBlock label="Материал" value={request.material} />
                <DetailBlock
                  label="Затраты"
                  value={request.costs ? `${request.costs.toLocaleString("ru-RU")} руб.` : undefined}
                />
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-900">Фотофиксация</h3>
                  <span className="text-xs text-zinc-500">{request.photos.length} файла</span>
                </div>
                {request.photos.length ? (
                  <div className="grid grid-cols-2 gap-3">
                    {request.photos.map((photo) => (
                      <div
                        className="overflow-hidden rounded-md border border-zinc-200"
                        key={photo.id}
                      >
                        <img
                          alt={photo.name}
                          className="h-32 w-full object-cover"
                          src={photo.url}
                        />
                        <div className="px-3 py-2">
                          <p className="truncate text-xs font-medium text-zinc-800">
                            {photo.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-zinc-500">
                            {formatFileSize(photo.size)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-32 flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 text-center">
                    <Camera className="size-5 text-zinc-400" strokeWidth={1.8} />
                    <p className="mt-2 text-sm text-zinc-600">Фото еще не прикреплены</p>
                  </div>
                )}
              </div>

              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
                <div className="mb-1 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="size-4" strokeWidth={1.8} />
                  Карточка готова к назначению
                </div>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white p-3">
      <p className="text-[11px] uppercase tracking-[0.14em] text-zinc-400">{label}</p>
      <p className="mt-1 text-sm font-medium text-zinc-900">{value}</p>
    </div>
  );
}

function DetailBlock({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-zinc-500">{label}</p>
      <p className="mt-1 text-sm leading-6 text-zinc-900">{value || "Не указано"}</p>
    </div>
  );
}
