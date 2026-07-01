import { jsx as _jsx } from "react/jsx-runtime";
import { EmptyState } from '../components/ui/empty-state';
export function PlaceholderPage({ title }) {
    return (_jsx(EmptyState, { title: `${title} coming soon`, description: `The ${title.toLowerCase()} workflow will follow the same production data model and UI patterns already used in the dashboard and API.`, actionLabel: `Go to dashboard`, onAction: () => window.location.assign('/') }));
}
