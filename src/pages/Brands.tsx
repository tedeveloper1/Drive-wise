import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { brands, vehicleModels, vehicles } from '@/data/mockData';
import { ArrowRight, Globe, MapPin } from 'lucide-react';

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container-custom">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Browse by Brand
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Explore vehicles from the world's leading automotive manufacturers. 
              Find your perfect car from trusted brands.
            </p>
          </div>

          {/* Brands Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand, index) => {
              const brandModels = vehicleModels.filter(m => m.brand_id === brand.id);
              const brandVehicles = vehicles.filter(v => v.brand_id === brand.id);
              
              return (
                <Link
                  key={brand.id}
                  to={`/vehicles?brand=${brand.id}`}
                  className="group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="glass-card p-6 card-hover h-full">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <span className="text-3xl font-display font-bold text-primary">
                          {brand.brand_name.charAt(0)}
                        </span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>

                    <h2 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">
                      {brand.brand_name}
                    </h2>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {brand.brand_description}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {brand.country}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Globe className="w-4 h-4" />
                        Website
                      </span>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-border">
                      <div>
                        <p className="text-2xl font-bold text-primary">{brandModels.length}</p>
                        <p className="text-xs text-muted-foreground">Models</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{brandVehicles.length}</p>
                        <p className="text-xs text-muted-foreground">Listed</p>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
