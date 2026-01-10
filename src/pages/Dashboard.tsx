import { Link, Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { 
  LayoutDashboard, 
  Car, 
  PlusCircle, 
  Heart, 
  Settings, 
  Bell,
  LogOut,
  TrendingUp,
  DollarSign,
  Eye,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { vehicles, getVehicleWithDetails, users, dashboardStats } from '@/data/mockData';

const sidebarLinks = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Car, label: 'My Vehicles', href: '/dashboard/vehicles' },
  { icon: PlusCircle, label: 'Add Vehicle', href: '/dashboard/add-vehicle' },
  { icon: Heart, label: 'Favorites', href: '/dashboard/favorites' },
  { icon: Bell, label: 'Notifications', href: '/dashboard/notifications', badge: 3 },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

// Mock current user
const currentUser = users[2]; // Michael Chen - regular user

export default function UserDashboard() {
  const location = useLocation();
  
  // Get user's vehicles
  const userVehicles = vehicles.filter(v => v.user_id === currentUser.id);
  const availableVehicles = userVehicles.filter(v => v.status === 'available');
  const rentedVehicles = userVehicles.filter(v => v.status === 'rented');

  // Mock stats
  const stats = [
    { 
      icon: Car, 
      label: 'Listed Vehicles', 
      value: userVehicles.length, 
      change: '+1 this month',
      color: 'text-primary' 
    },
    { 
      icon: Eye, 
      label: 'Total Views', 
      value: '2,847', 
      change: '+12% this week',
      color: 'text-success' 
    },
    { 
      icon: DollarSign, 
      label: 'Revenue', 
      value: '$4,520', 
      change: '+8% this month',
      color: 'text-accent' 
    },
    { 
      icon: Calendar, 
      label: 'Active Rentals', 
      value: rentedVehicles.length, 
      change: '1 ending soon',
      color: 'text-warning' 
    },
  ];

  return (
    <div className="min-h-screen bg-surface-sunken">
      <Header />
      
      <div className="pt-20 flex flex-col lg:flex-row">
        {/* Mobile Navigation */}
        <nav className="lg:hidden overflow-x-auto border-b border-border bg-card px-4 py-3 scrollbar-hide" aria-label="Dashboard navigation">
          <div className="flex gap-2">
            {sidebarLinks.map((link) => {
              const isActive = location.pathname === link.href || 
                (link.href !== '/dashboard' && location.pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.label}</span>
                  {link.badge && (
                    <Badge variant={isActive ? 'secondary' : 'default'} className="text-xs ml-1">
                      {link.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 fixed left-0 top-20 bottom-0 bg-card border-r border-border p-6" aria-label="Dashboard sidebar">
          {/* User Profile */}
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
            <img 
              src={currentUser.avatar} 
              alt=""
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">{currentUser.name}</p>
              <p className="text-sm text-muted-foreground capitalize">{currentUser.role}</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1" aria-label="Dashboard links">
            {sidebarLinks.map((link) => {
              const isActive = location.pathname === link.href || 
                (link.href !== '/dashboard' && location.pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="flex-1">{link.label}</span>
                  {link.badge && (
                    <Badge variant={isActive ? 'secondary' : 'default'} className="text-xs">
                      {link.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="absolute bottom-6 left-6 right-6">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
              <LogOut className="w-5 h-5" />
              Sign Out
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-6 lg:p-8">
          {location.pathname === '/dashboard' ? (
            <>
              {/* Welcome Banner */}
              <div className="mb-8">
                <h1 className="text-3xl font-display font-bold mb-2">
                  Welcome back, {currentUser.name.split(' ')[0]}!
                </h1>
                <p className="text-muted-foreground">
                  Here's an overview of your listings and activity.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="dashboard-card">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <TrendingUp className="w-4 h-4 text-success" />
                    </div>
                    <p className="text-2xl font-display font-bold mb-1">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-xs text-success mt-2">{stat.change}</p>
                  </div>
                ))}
              </div>

              {/* Recent Vehicles */}
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-display font-bold">Your Vehicles</h2>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/dashboard/vehicles">View All</Link>
                  </Button>
                </div>

                {userVehicles.length > 0 ? (
                  <div className="space-y-4">
                    {userVehicles.slice(0, 3).map((vehicle) => {
                      const details = getVehicleWithDetails(vehicle);
                      return (
                        <div 
                          key={vehicle.id}
                          className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                        >
                          <img 
                            src={vehicle.images[0]} 
                            alt={details.model?.model_name}
                            className="w-20 h-14 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-semibold">
                              {details.brand?.brand_name} {details.model?.model_name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {vehicle.production_year} • {details.variant?.name}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">${vehicle.price.toLocaleString()}</p>
                            <Badge 
                              variant={vehicle.status === 'available' ? 'available' : vehicle.status === 'rented' ? 'rented' : 'secondary'}
                            >
                              {vehicle.status}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Car className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">You haven't listed any vehicles yet</p>
                    <Button asChild>
                      <Link to="/dashboard/add-vehicle">Add Your First Vehicle</Link>
                    </Button>
                  </div>
                )}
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
