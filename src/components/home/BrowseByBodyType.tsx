import { Link } from 'react-router-dom';
import { Car, Truck, CarFront, Sun } from 'lucide-react';
import { bodyTypes } from '@/data/mockData';

const iconMap: Record<string, React.ElementType> = {
  'car': Car,
  'truck': Truck,
  'car-front': CarFront,
  'sun': Sun,
};

export function BrowseByBodyType() {
  return (
    <section className="section-padding bg-foreground text-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-2">Vehicle Types</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Browse by Body Type
          </h2>
          <p className="text-background/60 max-w-xl mx-auto">
            Whether you need a family SUV or a sporty coupe, find the perfect body style for your lifestyle.
          </p>
        </div>

        {/* Body Type Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {bodyTypes.map((type, index) => {
            const Icon = iconMap[type.icon] || Car;
            return (
              <Link
                key={type.id}
                to={`/vehicles?body=${type.id}`}
                className="group animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="aspect-[4/3] rounded-2xl bg-background/5 border border-background/10 p-6 flex flex-col items-center justify-center gap-4 hover:bg-background/10 hover:border-primary/50 transition-all card-hover">
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                    <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold group-hover:text-primary transition-colors">
                      {type.name}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
