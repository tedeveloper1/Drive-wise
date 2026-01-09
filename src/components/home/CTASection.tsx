import { Link } from 'react-router-dom';
import { ArrowRight, Car, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sell Your Car CTA */}
          <div className="relative rounded-3xl overflow-hidden group">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1493238792000-8113da705763?w=800&h=500&fit=crop)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 to-foreground/70" />
            </div>
            <div className="relative z-10 p-8 md:p-12">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <DollarSign className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                Sell Your Car
              </h3>
              <p className="text-white/70 mb-6 max-w-sm">
                List your vehicle on AutoVault and reach thousands of potential buyers. 
                Get the best price with our premium exposure.
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/sell">
                  Start Selling
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Rent a Car CTA */}
          <div className="relative rounded-3xl overflow-hidden group">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=500&fit=crop)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70" />
            </div>
            <div className="relative z-10 p-8 md:p-12">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                <Car className="w-7 h-7 text-white group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                Rent Your Dream Car
              </h3>
              <p className="text-white/80 mb-6 max-w-sm">
                Experience luxury and performance without commitment. 
                Flexible daily, weekly, and monthly rentals available.
              </p>
              <Button variant="heroOutline" size="lg" className="border-white/30 text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/vehicles?type=rent">
                  Browse Rentals
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
