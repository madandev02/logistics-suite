import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, Boxes, Building2, ClipboardList, Database, LayoutDashboard, LogOut, Menu, PackageSearch, ShieldCheck, Truck, Users, Warehouse } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { cn } from '../ui/cn';

const navigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/clients', label: 'Clients', icon: Users },
  { to: '/orders', label: 'Orders', icon: ClipboardList },
  { to: '/products', label: 'Products', icon: Boxes },
  { to: '/warehouses', label: 'Warehouses', icon: Warehouse },
  { to: '/inventory', label: 'Inventory', icon: Database },
  { to: '/deliveries', label: 'Deliveries', icon: Truck },
  { to: '/drivers', label: 'Drivers', icon: ShieldCheck },
  { to: '/vehicles', label: 'Vehicles', icon: PackageSearch },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Building2 }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-app-background text-white">
      <div className="mx-auto flex min-h-screen max-w-[1920px]">
        <aside className={cn('fixed inset-y-0 z-30 w-72 border-r border-app-border bg-app-surface px-4 py-5 lg:static lg:block', mobileOpen ? 'block' : 'hidden lg:block')}>
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-app-muted">Logistics Suite</p>
              <h1 className="mt-1 text-xl font-semibold">Operations Control</h1>
            </div>
            <Button variant="ghost" className="lg:hidden" onClick={() => setMobileOpen(false)}>
              <Menu className="h-4 w-4" />
            </Button>
          </div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition',
                      isActive ? 'bg-white/8 text-white' : 'text-app-muted hover:bg-white/4 hover:text-white'
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <div className="mt-8 rounded-xl border border-app-border bg-white/3 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-app-muted">Signed in as</p>
            <p className="mt-2 text-sm font-medium text-white">{user?.fullName ?? 'Logistics Operator'}</p>
            <p className="text-sm text-app-muted">{user?.role ?? 'Administrator'}</p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-app-border bg-app-background/90 px-4 py-4 backdrop-blur lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button variant="ghost" className="lg:hidden" onClick={() => setMobileOpen((value) => !value)}>
                  <Menu className="h-4 w-4" />
                </Button>
                <div>
                  <p className="text-sm text-app-muted">Real-time logistics operations</p>
                  <h2 className="text-lg font-semibold text-white">Command Center</h2>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="secondary" onClick={() => navigate('/orders')}>New Order</Button>
                <Button variant="ghost" onClick={signOut}>
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}