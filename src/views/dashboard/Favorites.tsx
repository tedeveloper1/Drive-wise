"use client";
"use client";
import Link from 'next/link';
import { Heart, Trash2, Eye, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useVehicles } from '@/contexts/VehicleContext';
import { toast } from 'sonner';

export default function Favorites() {
  const { getFavoriteVehicles, getVehicleDetails, toggleFavorite } = useVehicles();
  const favoriteVehicles = getFavoriteVehicles();

  const handleRemove = (vehicleId: string) => {
    toggleFavorite(vehicleId);
    toast.success('Removed from favorites');
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold">My Favorites</h1>
        <p className="text-muted-foreground">
          {favoriteVehicles.length} saved vehicle{favoriteVehicles.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Favorites List */}
      {favoriteVehicles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteVehicles.map((vehicle) => {
            const details = getVehicleDetails(vehicle);
            return (
              <div key={vehicle.id} className="dashboard-card group">
                <div className="relative mb-4">
                  <img
                    src={vehicle.images[0]}
                    alt={`${details.brand?.brand_name} ${details.model?.model_name}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge 
                      variant={
                        vehicle.status === 'available' ? 'available' : 
                        vehicle.status === 'rented' ? 'rented' : 'secondary'
                      }
                    >
                      {vehicle.status}
                    </Badge>
                  </div>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute top-3 right-3"
                    onClick={() => handleRemove(vehicle.id)}
                  >
                    <Heart className="w-4 h-4 fill-destructive text-destructive" />
                  </Button>
                </div>

                <h3 className="font-semibold text-lg mb-1">
                  {details.brand?.brand_name} {details.model?.model_name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {vehicle.production_year} • {details.variant?.name} • {vehicle.mileage.toLocaleString()} mi
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xl font-bold">${vehicle.price.toLocaleString()}</p>
                    {vehicle.price_per_day && (
                      <p className="text-sm text-muted-foreground">${vehicle.price_per_day}/day</p>
                    )}
                  </div>
                  <Badge variant="outline">
                    {vehicle.listing_type === 'both' ? 'Sale & Rent' : 
                     vehicle.listing_type === 'sale' ? 'For Sale' : 'For Rent'}
                  </Badge>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <Link href={`/vehicles/${vehicle.id}`}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleRemove(vehicle.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 dashboard-card">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
          <p className="text-muted-foreground mb-6">
            Start browsing vehicles and save your favorites here!
          </p>
          <Button asChild>
            <Link href="/vehicles">
              <ExternalLink className="w-4 h-4 mr-2" />
              Browse Vehicles
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
