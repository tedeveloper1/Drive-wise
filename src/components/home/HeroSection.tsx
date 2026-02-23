"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Car, Key, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { brands, bodyTypes } from '@/data/mockData';

export function HeroSection() {
  const router = useRouter();
  const [listingType, setListingType] = useState<'buy' | 'rent'>('buy');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedBodyType, setSelectedBodyType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (listingType === 'rent') params.set('type', 'rent');
    if (listingType === 'buy') params.set('type', 'sale');
    if (selectedBrand) params.set('brand', selectedBrand);
    if (selectedBodyType) params.set('body', selectedBodyType);
    if (priceRange) params.set('price', priceRange);
    router.push(`/vehicles?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&h=1080&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/60 to-foreground/90" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 animate-fade-in">
            Find Your Perfect
            <span className="text-gradient block mt-2">Drive Today</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover premium vehicles for sale or rent. From luxury sedans to powerful SUVs, 
            your next adventure starts here.
          </p>
        </div>

        {/* Search Box */}
        <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="glass-card p-2 md:p-3">
            {/* Tabs */}
            <div className="flex gap-1 mb-4 md:mb-6 bg-secondary/50 rounded-lg p-1 w-fit mx-auto" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={listingType === 'buy'}
                onClick={() => setListingType('buy')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium transition-all ${
                  listingType === 'buy' 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Car className="w-4 h-4" />
                Buy a Car
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={listingType === 'rent'}
                onClick={() => setListingType('rent')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium transition-all ${
                  listingType === 'rent' 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Key className="w-4 h-4" />
                Rent a Car
              </button>
            </div>

            {/* Search Fields */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4">
              <Select value={selectedBrand || "none"} onValueChange={(v) => setSelectedBrand(v === 'none' ? '' : v)}>
                <SelectTrigger className="h-12 md:h-14 bg-background/80 border-border/50" aria-label="Select brand">
                  <SelectValue placeholder="Select Brand" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">All Brands</SelectItem>
                  {brands.map((brand) => (
                    <SelectItem key={brand.id} value={brand.id}>
                      {brand.brand_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedBodyType || "none"} onValueChange={(v) => setSelectedBodyType(v === 'none' ? '' : v)}>
                <SelectTrigger className="h-12 md:h-14 bg-background/80 border-border/50" aria-label="Select body type">
                  <SelectValue placeholder="Body Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">All Types</SelectItem>
                  {bodyTypes.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      {type.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange || "none"} onValueChange={(v) => setPriceRange(v === 'none' ? '' : v)}>
                <SelectTrigger className="h-12 md:h-14 bg-background/80 border-border/50" aria-label="Select price range">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Any Price</SelectItem>
                  <SelectItem value="0-30000">Under $30,000</SelectItem>
                  <SelectItem value="30000-60000">$30,000 - $60,000</SelectItem>
                  <SelectItem value="60000-100000">$60,000 - $100,000</SelectItem>
                  <SelectItem value="100000+">$100,000+</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                variant="hero" 
                size="xl" 
                className="h-12 md:h-14"
                onClick={handleSearch}
              >
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          {[
            { value: '15K+', label: 'Vehicles Listed' },
            { value: '8K+', label: 'Happy Customers' },
            { value: '50+', label: 'Premium Brands' },
            { value: '4.9', label: 'Average Rating' },
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center animate-count-up"
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              <p className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/40" />
        </div>
      </div>
    </section>
  );
}
