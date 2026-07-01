export type RoleName =
  | 'Administrator'
  | 'Operations Manager'
  | 'Dispatcher'
  | 'Warehouse Employee'
  | 'Driver';

export type PermissionKey =
  | 'dashboard.read'
  | 'clients.manage'
  | 'products.manage'
  | 'warehouses.manage'
  | 'inventory.manage'
  | 'orders.manage'
  | 'deliveries.manage'
  | 'drivers.manage'
  | 'vehicles.manage'
  | 'reports.read'
  | 'settings.manage'
  | 'notifications.read'
  | 'search.read';

const rolePermissions: Record<RoleName, PermissionKey[]> = {
  Administrator: [
    'dashboard.read',
    'clients.manage',
    'products.manage',
    'warehouses.manage',
    'inventory.manage',
    'orders.manage',
    'deliveries.manage',
    'drivers.manage',
    'vehicles.manage',
    'reports.read',
    'settings.manage',
    'notifications.read',
    'search.read'
  ],
  'Operations Manager': [
    'dashboard.read',
    'clients.manage',
    'products.manage',
    'warehouses.manage',
    'inventory.manage',
    'orders.manage',
    'deliveries.manage',
    'drivers.manage',
    'vehicles.manage',
    'reports.read',
    'notifications.read',
    'search.read'
  ],
  Dispatcher: ['dashboard.read', 'orders.manage', 'deliveries.manage', 'drivers.manage', 'vehicles.manage', 'notifications.read', 'search.read'],
  'Warehouse Employee': ['dashboard.read', 'products.manage', 'warehouses.manage', 'inventory.manage', 'notifications.read', 'search.read'],
  Driver: ['dashboard.read', 'deliveries.manage', 'notifications.read', 'search.read']
};

export function hasPermission(role: RoleName, permission: PermissionKey) {
  return rolePermissions[role].includes(permission);
}

export function getPermissions(role: RoleName) {
  return rolePermissions[role];
}