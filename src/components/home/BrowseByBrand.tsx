import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { brands } from '@/data/mockData';

export function BrowseByBrand() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-2">Top Brands</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Browse by Brand
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Find vehicles from the world's most trusted automotive manufacturers.
          </p>
        </div>

        {/* Brand Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
          {brands.map((brand, index) => (
            <Link
              key={brand.id}
              to={`/vehicles?brand=${brand.id}`}
              className="group animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="aspect-square rounded-2xl bg-card border border-border/50 p-6 flex flex-col items-center justify-center gap-4 card-hover">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <span className="text-2xl font-display font-bold text-primary">
                    {brand.brand_name.charAt(0)}
                  </span>
                </div>
                <div className="text-center">
                  <p className="font-semibold group-hover:text-primary transition-colors">
                    {brand.brand_name}
                  </p>
                  <p className="text-xs text-muted-foreground">{brand.country}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-10">
          <Link 
            to="/brands" 
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View All Brands
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
