import { Link, Outlet, useLocation } from 'react-router-dom';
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
  Disc
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  vehicles, 
  brands, 
  users, 
  bodyTypes,
  engineTypes,
  transmissionTypes,
  dashboardStats 
} from '@/data/mockData';

const sidebarLinks = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Car, label: 'Vehicles', href: '/admin/vehicles', badge: vehicles.length },
  { icon: Tag, label: 'Brands', href: '/admin/brands', badge: brands.length },
  { icon: Building2, label: 'Body Types', href: '/admin/body-types' },
  { icon: Fuel, label: 'Engine Types', href: '/admin/engine-types' },
  { icon: Cog, label: 'Transmissions', href: '/admin/transmissions' },
  { icon: Disc, label: 'Drive Types', href: '/admin/drive-types' },
  { icon: Users, label: 'Users', href: '/admin/users', badge: users.length },
  { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

// Mock admin user
const adminUser = users[1]; // Sarah Mitchell - admin

export default function AdminDashboard() {
  const location = useLocation();

  const stats = [
    { label: 'Total Vehicles', value: dashboardStats.totalVehicles, change: '+3' },
    { label: 'Available', value: dashboardStats.availableVehicles, change: '+1' },
    { label: 'Currently Rented', value: dashboardStats.rentedVehicles, change: '-2' },
    { label: 'Total Users', value: dashboardStats.totalUsers, change: '+5' },
    { label: 'Total Brands', value: dashboardStats.totalBrands, change: '0' },
    { label: 'Monthly Revenue', value: `$${dashboardStats.monthlyRevenue.toLocaleString()}`, change: '+12%' },
  ];

  return (
    <div className="min-h-screen bg-surface-sunken">
      <Header />
      
      <div className="pt-20 flex flex-col lg:flex-row">
        {/* Mobile Navigation */}
        <nav className="lg:hidden overflow-x-auto border-b border-border bg-foreground px-4 py-3 scrollbar-hide" aria-label="Admin navigation">
          <div className="flex gap-2">
            {sidebarLinks.map((link) => {
              const isActive = location.pathname === link.href || 
                (link.href !== '/admin' && location.pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  to={link.href}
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
              <p className="text-sm text-background/60">{adminUser.name}</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1" aria-label="Admin links">
            {sidebarLinks.map((link) => {
              const isActive = location.pathname === link.href || 
                (link.href !== '/admin' && location.pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-background/70 hover:bg-background/10 hover:text-background'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="flex-1">{link.label}</span>
                  {link.badge && (
                    <Badge variant="secondary" className="text-xs bg-background/20 text-background">
                      {link.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-6 lg:p-8">
          {location.pathname === '/admin' ? (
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
                  <Link to="/admin/vehicles/new">Add New Vehicle</Link>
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
                {/* Recent Vehicles */}
                <div className="dashboard-card md:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-display font-bold">Recent Vehicles</h2>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/admin/vehicles">View All</Link>
                    </Button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Vehicle</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Owner</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Status</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vehicles.slice(0, 5).map((vehicle) => {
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
                              <td className="py-3 px-2">
                                <Badge variant={vehicle.status === 'available' ? 'available' : vehicle.status === 'rented' ? 'rented' : 'secondary'}>
                                  {vehicle.status}
                                </Badge>
                              </td>
                              <td className="py-3 px-2 font-medium">${vehicle.price.toLocaleString()}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="dashboard-card">
                  <h2 className="text-xl font-display font-bold mb-6">Platform Stats</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Body Types</span>
                      <span className="font-bold">{bodyTypes.length}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Engine Types</span>
                      <span className="font-bold">{engineTypes.length}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Transmissions</span>
                      <span className="font-bold">{transmissionTypes.length}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Avg. Rating</span>
                      <span className="font-bold">{dashboardStats.averageRating} ⭐</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-muted-foreground">Total Bookings</span>
                      <span className="font-bold">{dashboardStats.totalBookings}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Users Table */}
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-display font-bold">Recent Users</h2>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/admin/users">Manage Users</Link>
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">User</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Email</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Role</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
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
                            <Badge variant={user.status === 'active' ? 'available' : 'secondary'}>
                              {user.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-2 text-sm text-muted-foreground">{user.created_at}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}
