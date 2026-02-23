"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  Tag,
  Settings, 
  BarChart3,
  Shield,
  Building2,
  Fuel,
  Cog,
  Disc,
  CreditCard,
  Globe,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAdmin } from '@/contexts/AdminContext';

const sidebarLinks = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Car, label: 'Vehicles', href: '/admin/vehicles' },
  { icon: Tag, label: 'Brands', href: '/admin/brands' },
  { icon: Building2, label: 'Body Types', href: '/admin/body-types' },
  { icon: Fuel, label: 'Engine Types', href: '/admin/engine-types' },
  { icon: Cog, label: 'Transmissions', href: '/admin/transmissions' },
  { icon: Disc, label: 'Drive Types', href: '/admin/drive-types' },
  { icon: Users, label: 'Users', href: '/admin/users' },
  { icon: CreditCard, label: 'Pricing Plans', href: '/admin/plans' },
  { icon: Clock, label: 'Periods', href: '/admin/periods' },
  { icon: Globe, label: 'States', href: '/admin/states' },
  { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export default function AdminDashboard({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const { brands, users, vehicles, analytics, pricingPlans } = useAdmin();

  const stats = [
    { label: 'Total Vehicles', value: vehicles.length, change: '+3' },
    { label: 'Available', value: vehicles.filter(v => v.status === 'available').length, change: '+1' },
    { label: 'Pending Approval', value: vehicles.filter(v => v.status === 'pending').length, change: '+2' },
    { label: 'Total Users', value: users.length, change: '+5' },
    { label: 'Active Plans', value: pricingPlans.filter(p => p.is_active).length, change: '0' },
    { label: 'Monthly Revenue', value: `$${analytics.monthlyRevenue[11]?.toLocaleString() || 0}`, change: '+12%' },
  ];

  // Get admin user
  const adminUser = users.find(u => u.role === 'admin') || users[0];

  return (
    <div className="min-h-screen bg-surface-sunken">
      <Header />
      
      <div className="pt-20 flex flex-col lg:flex-row">
        {/* Mobile Navigation */}
        <nav className="lg:hidden overflow-x-auto border-b border-border bg-foreground px-4 py-3 scrollbar-hide" aria-label="Admin navigation">
          <div className="flex gap-2">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href || 
                (link.href !== '/admin' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-background/10 text-background/80 hover:bg-background/20'
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 fixed left-0 top-20 bottom-0 bg-foreground text-background p-6 overflow-y-auto" aria-label="Admin sidebar">
          {/* Admin Badge */}
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-background/10">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold">Admin Panel</p>
              <p className="text-sm text-background/60">{adminUser?.name}</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1" aria-label="Admin links">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href || 
                (link.href !== '/admin' && pathname.startsWith(link.href));
              
              // Dynamic badge counts
              let badgeCount: number | undefined;
              if (link.href === '/admin/vehicles') badgeCount = vehicles.length;
              if (link.href === '/admin/brands') badgeCount = brands.length;
              if (link.href === '/admin/users') badgeCount = users.length;
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-background/70 hover:bg-background/10 hover:text-background'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="flex-1">{link.label}</span>
                  {badgeCount !== undefined && (
                    <Badge variant="secondary" className="text-xs bg-background/20 text-background">
                      {badgeCount}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-6 lg:p-8">
          {pathname === '/admin' ? (
            <>
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-3xl font-display font-bold mb-2">Admin Dashboard</h1>
                  <p className="text-muted-foreground">
                    Manage your platform's vehicles, users, and settings.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/admin/vehicles">Manage Vehicles</Link>
                </Button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="dashboard-card text-center">
                    <p className="text-2xl font-display font-bold mb-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mb-2">{stat.label}</p>
                    <Badge variant={stat.change.startsWith('+') ? 'available' : stat.change.startsWith('-') ? 'rented' : 'secondary'}>
                      {stat.change}
                    </Badge>
                  </div>
                ))}
              </div>

              {/* Quick Management */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* Pending Vehicles */}
                <div className="dashboard-card md:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-display font-bold">Pending Approval</h2>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/admin/vehicles">View All</Link>
                    </Button>
                  </div>
                  {vehicles.filter(v => v.status === 'pending').length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Vehicle</th>
                            <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Owner</th>
                            <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Price</th>
                            <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {vehicles.filter(v => v.status === 'pending').slice(0, 5).map((vehicle) => {
                            const brand = brands.find(b => b.id === vehicle.brand_id);
                            const owner = users.find(u => u.id === vehicle.user_id);
                            return (
                              <tr key={vehicle.id} className="border-b border-border/50 hover:bg-secondary/50">
                                <td className="py-3 px-2">
                                  <div className="flex items-center gap-3">
                                    <img 
                                      src={vehicle.images[0]} 
                                      alt=""
                                      className="w-12 h-8 rounded object-cover"
                                    />
                                    <span className="font-medium text-sm">{brand?.brand_name}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-2 text-sm text-muted-foreground">{owner?.name}</td>
                                <td className="py-3 px-2 font-medium">${vehicle.price.toLocaleString()}</td>
                                <td className="py-3 px-2">
                                  <Badge variant="secondary">Pending</Badge>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No vehicles pending approval</p>
                    </div>
                  )}
                </div>

                {/* Quick Stats */}
                <div className="dashboard-card">
                  <h2 className="text-xl font-display font-bold mb-6">Platform Stats</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Brands</span>
                      <span className="font-bold">{brands.length}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Body Types</span>
                      <span className="font-bold">{6}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Active Users</span>
                      <span className="font-bold">{users.filter(u => u.status === 'active').length}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Active Plans</span>
                      <span className="font-bold">{pricingPlans.filter(p => p.is_active).length}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Total Revenue</span>
                      <span className="font-bold">${analytics.totalRevenue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Users */}
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-display font-bold">Recent Users</h2>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/admin/users">Manage Users</Link>
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">User</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Email</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Role</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Plan</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.slice(0, 5).map((user) => {
                        const plan = pricingPlans.find(p => p.id === user.plan_id);
                        return (
                          <tr key={user.id} className="border-b border-border/50 hover:bg-secondary/50">
                            <td className="py-3 px-2">
                              <div className="flex items-center gap-3">
                                <img 
                                  src={user.avatar} 
                                  alt={user.name}
                                  className="w-8 h-8 rounded-full object-cover"
                                />
                                <span className="font-medium text-sm">{user.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-2 text-sm text-muted-foreground">{user.email}</td>
                            <td className="py-3 px-2">
                              <Badge variant={user.role === 'admin_spa' ? 'premium' : user.role === 'admin' ? 'default' : 'secondary'}>
                                {user.role}
                              </Badge>
                            </td>
                            <td className="py-3 px-2">
                              <Badge variant="outline">{plan?.name || 'Free'}</Badge>
                            </td>
                            <td className="py-3 px-2">
                              <Badge variant={user.status === 'active' ? 'available' : 'rented'}>
                                {user.status}
                              </Badge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
