import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { vehicles } from '@/data/mockData';

export function FeaturedVehicles() {
  const featuredVehicles = vehicles.filter(v => v.status === 'available').slice(0, 6);

  return (
    <section className="section-padding bg-surface-sunken">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-primary font-semibold mb-2">Featured Collection</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Handpicked Vehicles
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Explore our curated selection of premium vehicles, each inspected and verified for quality.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/vehicles" className="gap-2">
              View All Vehicles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVehicles.map((vehicle, index) => (
            <div 
              key={vehicle.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <VehicleCard vehicle={vehicle} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
