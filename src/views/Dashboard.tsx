"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { 
  LayoutDashboard, 
  Car, 
  PlusCircle, 
  Heart, 
  Settings, 
  Bell,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useVehicles } from '@/contexts/VehicleContext';
import DashboardOverview from '@/views/dashboard/DashboardOverview';

export default function UserDashboard({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const { currentUser, getUnreadCount } = useVehicles();
  const unreadCount = getUnreadCount();

  const sidebarLinks = [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
    { icon: Car, label: 'My Vehicles', href: '/dashboard/vehicles' },
    { icon: PlusCircle, label: 'Add Vehicle', href: '/dashboard/add-vehicle' },
    { icon: Heart, label: 'Favorites', href: '/dashboard/favorites' },
    { icon: Bell, label: 'Notifications', href: '/dashboard/notifications', badge: unreadCount > 0 ? unreadCount : undefined },
    { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-surface-sunken">
      <Header />
      
      <div className="pt-20 flex flex-col lg:flex-row">
        {/* Mobile Navigation */}
        <nav className="lg:hidden overflow-x-auto border-b border-border bg-card px-4 py-3 scrollbar-hide">
          <div className="flex gap-2">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href || 
                (link.href !== '/dashboard' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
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
        <aside className="hidden lg:block w-64 fixed left-0 top-20 bottom-0 bg-card border-r border-border p-6">
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
            <img src={currentUser?.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
            <div>
              <p className="font-semibold">{currentUser?.name}</p>
              <p className="text-sm text-muted-foreground capitalize">{currentUser?.role}</p>
            </div>
          </div>

          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href || 
                (link.href !== '/dashboard' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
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

          <div className="absolute bottom-6 left-6 right-6">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
              <LogOut className="w-5 h-5" />
              Sign Out
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-6 lg:p-8">
          {pathname === '/dashboard' ? <DashboardOverview /> : children}
        </main>
      </div>
    </div>
  );
}
