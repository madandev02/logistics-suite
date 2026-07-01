import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select, TextArea } from '../ui/Input';
import { DataTable } from '../ui/DataTable';
import { EmptyState } from '../ui/empty-state';
import { Modal } from '../forms/Modal';
export function ResourcePage({ title, description, endpoint, columns, fields, rowKey, searchPlaceholder = 'Search records', addLabel = 'New record', mapCreatePayload, mapUpdatePayload, emptyTitle, emptyDescription, renderStatus }) {
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState(columns[0]?.key ?? 'created_at');
    const [sortOrder, setSortOrder] = useState('desc');
    const [selected, setSelected] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [form, setForm] = useState({});
    async function load() {
        setIsLoading(true);
        const response = await api.get(endpoint, {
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
    function openEdit(row) {
        setSelected(row);
        const nextForm = {};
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
            await api.put(`${endpoint}/${selected.id}`, payload);
        }
        else {
            await api.post(endpoint, payload);
        }
        setIsOpen(false);
        await load();
    }
    async function remove(row) {
        await api.delete(`${endpoint}/${row.id}`);
        await load();
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-brand-secondary", children: titleToShow }), _jsx("h1", { className: "mt-2 text-3xl font-semibold tracking-tight text-white", children: title }), _jsx("p", { className: "mt-2 max-w-2xl text-sm text-brand-secondary", children: description })] }), _jsxs("div", { className: "flex flex-col gap-3 sm:flex-row", children: [_jsx(Input, { value: search, onChange: (event) => setSearch(event.target.value), placeholder: searchPlaceholder, className: "w-full sm:w-72" }), _jsx(Button, { onClick: openCreate, children: addLabel })] })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsxs("div", { className: "text-sm font-medium text-white", children: [title, " records"] }), _jsx("div", { className: "text-sm text-brand-secondary", children: "Sorted and filtered directly from PostgreSQL" })] }), _jsx(Button, { variant: "secondary", onClick: load, children: "Refresh" })] }) }), _jsx(CardBody, { className: "p-0", children: isLoading ? (_jsxs("div", { className: "space-y-3 p-5", children: [_jsx("div", { className: "h-12 rounded-[14px] bg-white/5" }), _jsx("div", { className: "h-12 rounded-[14px] bg-white/5" }), _jsx("div", { className: "h-12 rounded-[14px] bg-white/5" })] })) : items.length ? (_jsx(DataTable, { columns: columns, data: items, sortBy: sortBy, sortOrder: sortOrder, onSort: (columnKey) => {
                                if (sortBy === columnKey) {
                                    setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
                                }
                                else {
                                    setSortBy(columnKey);
                                    setSortOrder('asc');
                                }
                            }, onEdit: openEdit, onDelete: remove, rowKey: rowKey })) : (_jsx("div", { className: "p-5", children: _jsx(EmptyState, { title: emptyTitle, description: emptyDescription, actionLabel: addLabel, onAction: openCreate }) })) })] }), _jsxs(Modal, { title: selected ? `Edit ${title}` : `Create ${title}`, open: isOpen, onClose: () => setIsOpen(false), children: [_jsx("div", { className: "grid gap-4 md:grid-cols-2", children: fields.map((field) => (_jsxs("label", { className: "space-y-2 md:col-span-1", children: [_jsx("span", { className: "text-sm font-medium text-white", children: field.label }), field.type === 'textarea' ? (_jsx(TextArea, { rows: 4, value: form[field.name] ?? '', onChange: (event) => setForm((current) => ({ ...current, [field.name]: event.target.value })) })) : field.type === 'select' ? (_jsxs(Select, { value: form[field.name] ?? '', onChange: (event) => setForm((current) => ({ ...current, [field.name]: event.target.value })), children: [_jsx("option", { value: "", children: "Select one" }), field.options?.map((option) => (_jsx("option", { value: option.value, children: option.label }, option.value)))] })) : (_jsx(Input, { type: field.type, value: form[field.name] ?? '', onChange: (event) => setForm((current) => ({ ...current, [field.name]: event.target.value })), placeholder: field.label }))] }, field.name))) }), _jsxs("div", { className: "mt-6 flex justify-end gap-3", children: [_jsx(Button, { variant: "secondary", onClick: () => setIsOpen(false), children: "Cancel" }), _jsx(Button, { onClick: () => void submit(), children: "Save changes" })] })] })] }));
}
