"use client";
import { useState } from 'react';
import Link from 'next/link';
import { Heart, Fuel, Settings2, Users, Calendar, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Vehicle, getVehicleWithDetails } from '@/data/mockData';

interface VehicleCardProps {
  vehicle: Vehicle;
  variant?: 'default' | 'compact' | 'horizontal';
}

export function VehicleCard({ vehicle, variant = 'default' }: VehicleCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const details = getVehicleWithDetails(vehicle);

  const statusVariant = {
    available: 'available',
    rented: 'rented',
    sold: 'sold',
    maintenance: 'maintenance',
    pending: 'pending',
  } as const;

  const listingBadge = vehicle.listing_type === 'rent' ? 'rent' : vehicle.listing_type === 'sale' ? 'sale' : null;

  if (variant === 'horizontal') {
    return (
      <div className="vehicle-card flex flex-col md:flex-row">
        <div className="relative md:w-80 h-48 md:h-auto">
          <img 
            src={vehicle.images[0]} 
            alt={`${details.brand?.brand_name} ${details.model?.model_name}`}
            className="w-full h-full object-cover"
          />
        <button 
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-destructive text-destructive' : 'text-muted-foreground'}`} />
        </button>
          <div className="absolute top-3 left-3 flex gap-2">
            {listingBadge && <Badge variant={listingBadge}>{vehicle.listing_type === 'rent' ? 'For Rent' : 'For Sale'}</Badge>}
            <Badge variant={statusVariant[vehicle.status]}>{vehicle.status}</Badge>
          </div>
        </div>
        <div className="flex-1 p-5">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-sm text-muted-foreground">{details.brand?.brand_name}</p>
              <h3 className="text-xl font-display font-bold">{details.model?.model_name} {details.variant?.name}</h3>
            </div>
            <div className="text-right">
              {vehicle.listing_type !== 'rent' && (
                <p className="text-2xl font-bold text-primary">${vehicle.price.toLocaleString()}</p>
              )}
              {vehicle.price_per_day && (
                <p className="text-sm text-muted-foreground">${vehicle.price_per_day}/day</p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{vehicle.production_year}</span>
            <span className="flex items-center gap-1.5"><Fuel className="w-4 h-4" />{details.engineType?.name}</span>
            <span className="flex items-center gap-1.5"><Settings2 className="w-4 h-4" />{details.transmissionType?.name}</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{vehicle.seats} seats</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{vehicle.mileage.toLocaleString()} mi</span>
          </div>
          <div className="flex gap-3">
            <Button asChild className="flex-1">
              <Link href={`/vehicles/${vehicle.id}`}>View Details</Link>
            </Button>
            <Button variant="outline">Contact Seller</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="vehicle-card group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={vehicle.images[0]} 
          alt={`${details.brand?.brand_name} ${details.model?.model_name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      <button 
        type="button"
        onClick={(e) => {
          e.preventDefault();
          setIsFavorite(!isFavorite);
        }}
        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform"
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={isFavorite}
      >
        <Heart className={`w-4 h-4 ${isFavorite ? 'fill-destructive text-destructive' : 'text-muted-foreground'}`} />
      </button>
        <div className="absolute top-3 left-3 flex gap-2">
          {listingBadge && <Badge variant={listingBadge}>{vehicle.listing_type === 'rent' ? 'For Rent' : 'For Sale'}</Badge>}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-12">
          <Badge variant={statusVariant[vehicle.status]}>{vehicle.status}</Badge>
        </div>
      </div>
      <div className="p-5">
        <div className="mb-3">
          <p className="text-sm text-muted-foreground">{details.brand?.brand_name} • {vehicle.production_year}</p>
          <h3 className="text-lg font-display font-bold">{details.model?.model_name} {details.variant?.name}</h3>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1"><Fuel className="w-3.5 h-3.5" />{details.engineType?.name}</span>
          <span className="flex items-center gap-1"><Settings2 className="w-3.5 h-3.5" />{details.transmissionType?.name}</span>
          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{vehicle.seats}</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            {vehicle.listing_type !== 'rent' && (
              <p className="text-xl font-bold text-primary">${vehicle.price.toLocaleString()}</p>
            )}
            {vehicle.price_per_day && (
              <p className="text-sm text-muted-foreground">${vehicle.price_per_day}/day</p>
            )}
          </div>
          <Button size="sm" asChild>
            <Link href={`/vehicles/${vehicle.id}`}>View</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
