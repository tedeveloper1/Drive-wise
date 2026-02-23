"use client";
"use client";
import Link from 'next/link';
import { Car, Eye, DollarSign, Calendar, TrendingUp, PlusCircle, Crown, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useVehicles } from '@/contexts/VehicleContext';
import { useAdmin } from '@/contexts/AdminContext';

export default function DashboardOverview() {
  const { currentUser, getUserVehicles, getVehicleDetails } = useVehicles();
  const { canUserAddVehicle, getUserVehicleLimit, getVehicleCountByUser, pricingPlans, users } = useAdmin();
  
  const userVehicles = getUserVehicles();
  const availableVehicles = userVehicles.filter(v => v.status === 'available');
  const rentedVehicles = userVehicles.filter(v => v.status === 'rented');
  const pendingVehicles = userVehicles.filter(v => v.status === 'pending');

  // Plan info
  const adminUser = users.find(u => u.id === currentUser?.id);
  const currentPlan = pricingPlans.find(p => p.id === adminUser?.plan_id);
  const vehicleLimit = currentUser ? getUserVehicleLimit(currentUser.id) : 0;
  const vehicleCount = currentUser ? getVehicleCountByUser(currentUser.id) : 0;
  const canAdd = currentUser ? canUserAddVehicle(currentUser.id) : false;
  const isUnlimited = vehicleLimit === -1;
  const usagePercent = isUnlimited ? 0 : (vehicleCount / vehicleLimit) * 100;

  // Calculate estimated revenue
  const totalValue = userVehicles.reduce((sum, v) => sum + v.price, 0);
  const rentalRevenue = rentedVehicles.reduce((sum, v) => sum + (v.price_per_day || 0) * 7, 0);

  const stats = [
    { 
      icon: Car, 
      label: 'Listed Vehicles', 
      value: userVehicles.length, 
      change: pendingVehicles.length > 0 ? `${pendingVehicles.length} pending` : 'All approved',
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
      label: 'Est. Revenue', 
      value: `$${rentalRevenue.toLocaleString()}`, 
      change: '+8% this month',
      color: 'text-accent' 
    },
    { 
      icon: Calendar, 
      label: 'Active Rentals', 
      value: rentedVehicles.length, 
      change: rentedVehicles.length > 0 ? '1 ending soon' : 'No active rentals',
      color: 'text-warning' 
    },
  ];

  return (
    <>
      {/* Welcome Banner */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">
          Welcome back, {currentUser?.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here's an overview of your listings and activity.
        </p>
      </div>

      {/* Plan Usage Card */}
      <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-primary/10 via-background to-accent/10 border border-border">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              {isUnlimited ? <Crown className="w-6 h-6 text-primary" /> : <Zap className="w-6 h-6 text-primary" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{currentPlan?.name || 'Freemium'} Plan</h3>
                <Badge variant="secondary" className="text-xs">
                  ${currentPlan?.price || 0}/mo
                </Badge>
              </div>
              {isUnlimited ? (
                <p className="text-sm text-muted-foreground">Unlimited listings available</p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {vehicleCount} of {vehicleLimit} listings used
                </p>
              )}
            </div>
          </div>
          
          {!isUnlimited && (
            <div className="flex-1 max-w-xs">
              <Progress value={usagePercent} className="h-2 mb-2" />
              <p className="text-xs text-right text-muted-foreground">
                {vehicleLimit - vehicleCount} listings remaining
              </p>
            </div>
          )}
          
          {!isUnlimited && (
            <Button variant="outline" size="sm" asChild>
              <Link href="/pricing" className="gap-2">
                <Crown className="w-4 h-4" />
                Upgrade Plan
              </Link>
            </Button>
          )}
        </div>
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
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/vehicles">View All</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/dashboard/add-vehicle">
                <PlusCircle className="w-4 h-4 mr-2" />
                Add New
              </Link>
            </Button>
          </div>
        </div>

        {userVehicles.length > 0 ? (
          <div className="space-y-4">
            {userVehicles.slice(0, 5).map((vehicle) => {
              const details = getVehicleDetails(vehicle);
              return (
                <Link
                  key={vehicle.id}
                  href={`/dashboard/vehicles/${vehicle.id}/edit`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <img 
                    src={vehicle.images[0]} 
                    alt={details.model?.model_name}
                    className="w-20 h-14 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">
                      {details.brand?.brand_name} {details.model?.model_name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.production_year} • {details.variant?.name}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold">${vehicle.price.toLocaleString()}</p>
                    <Badge 
                      variant={
                        vehicle.status === 'available' ? 'available' : 
                        vehicle.status === 'rented' ? 'rented' : 
                        vehicle.status === 'pending' ? 'secondary' : 'secondary'
                      }
                    >
                      {vehicle.status}
                    </Badge>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Car className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">You haven't listed any vehicles yet</p>
            <Button asChild>
              <Link href="/dashboard/add-vehicle">Add Your First Vehicle</Link>
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
