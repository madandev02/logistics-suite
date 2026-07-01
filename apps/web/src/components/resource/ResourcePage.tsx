import { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import type { ApiResponse, ResourcePageResult } from '../../types';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select, TextArea } from '../ui/Input';
import { DataTable, type TableColumn } from '../ui/DataTable';
import { EmptyState } from '../ui/empty-state';
import { Badge } from '../ui/Badge';
import { Modal } from '../forms/Modal';

type FieldType = 'text' | 'email' | 'number' | 'textarea' | 'date' | 'select';

export type ResourceField = {
  name: string;
  label: string;
  type: FieldType;
  options?: Array<{ label: string; value: string }>;
  required?: boolean;
};

type ResourcePageProps<T extends Record<string, unknown>> = {
  title: string;
  description: string;
  endpoint: string;
  columns: TableColumn<T>[];
  fields: ResourceField[];
  rowKey: (row: T) => string;
  searchPlaceholder?: string;
  addLabel?: string;
  mapCreatePayload?: (form: Record<string, string>) => Record<string, unknown>;
  mapUpdatePayload?: (form: Record<string, string>) => Record<string, unknown>;
  emptyTitle: string;
  emptyDescription: string;
  renderStatus?: (value: unknown) => string;
};

export function ResourcePage<T extends Record<string, unknown>>({
  title,
  description,
  endpoint,
  columns,
  fields,
  rowKey,
  searchPlaceholder = 'Search records',
  addLabel = 'New record',
  mapCreatePayload,
  mapUpdatePayload,
  emptyTitle,
  emptyDescription,
  renderStatus
}: ResourcePageProps<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState(columns[0]?.key ?? 'created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<T | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  async function load() {
    setIsLoading(true);
    const response = await api.get<ApiResponse<ResourcePageResult<T>>>(endpoint, {
      params: { page: 1, pageSize: 100, search, sortBy, sortOrder }
    });
    setItems(response.data.data?.items ?? []);
    setIsLoading(false);
  }

  useEffect(() => {
    void load();
  }, [endpoint, search, sortBy, sortOrder]);

  const titleToShow = useMemo(() => title, [title]);

  function openCreate() {
    setSelected(null);
    setForm({});
    setIsOpen(true);
  }

  function openEdit(row: T) {
    setSelected(row);
    const nextForm: Record<string, string> = {};
    for (const field of fields) {
      const value = row[field.name];
      nextForm[field.name] = value === null || typeof value === 'undefined' ? '' : String(value);
    }
    setForm(nextForm);
    setIsOpen(true);
  }

  async function submit() {
    const payload = selected ? (mapUpdatePayload?.(form) ?? form) : (mapCreatePayload?.(form) ?? form);

    if (selected) {
      await api.put(`${endpoint}/${selected.id as string}`, payload);
    } else {
      await api.post(endpoint, payload);
    }

    setIsOpen(false);
    await load();
  }

  async function remove(row: T) {
    await api.delete(`${endpoint}/${row.id as string}`);
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-brand-secondary">{titleToShow}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-brand-secondary">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={searchPlaceholder} className="w-full sm:w-72" />
          <Button onClick={openCreate}>{addLabel}</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-white">{title} records</div>
              <div className="text-sm text-brand-secondary">Sorted and filtered directly from PostgreSQL</div>
            </div>
            <Button variant="secondary" onClick={load}>Refresh</Button>
          </div>
        </CardHeader>
        <CardBody className="p-0">
          {isLoading ? (
            <div className="space-y-3 p-5">
              <div className="h-12 rounded-[14px] bg-white/5" />
              <div className="h-12 rounded-[14px] bg-white/5" />
              <div className="h-12 rounded-[14px] bg-white/5" />
            </div>
          ) : items.length ? (
            <DataTable
              columns={columns}
              data={items}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={(columnKey) => {
                if (sortBy === columnKey) {
                  setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
                } else {
                  setSortBy(columnKey);
                  setSortOrder('asc');
                }
              }}
              onEdit={openEdit}
              onDelete={remove}
              rowKey={rowKey}
            />
          ) : (
            <div className="p-5">
              <EmptyState title={emptyTitle} description={emptyDescription} actionLabel={addLabel} onAction={openCreate} />
            </div>
          )}
        </CardBody>
      </Card>

      <Modal title={selected ? `Edit ${title}` : `Create ${title}`} open={isOpen} onClose={() => setIsOpen(false)}>
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <label key={field.name} className="space-y-2 md:col-span-1">
              <span className="text-sm font-medium text-white">{field.label}</span>
              {field.type === 'textarea' ? (
                <TextArea rows={4} value={form[field.name] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))} />
              ) : field.type === 'select' ? (
                <Select value={form[field.name] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}>
                  <option value="">Select one</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              ) : (
                <Input
                  type={field.type}
                  value={form[field.name] ?? ''}
                  onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
                  placeholder={field.label}
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={() => void submit()}>Save changes</Button>
        </div>
      </Modal>
    </div>
  );
}