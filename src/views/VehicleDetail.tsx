"use client";
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  vehicles, 
  periods,
  getVehicleWithDetails 
} from '@/data/mockData';
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Heart,
  Share2,
  Fuel,
  Settings2,
  Users,
  Calendar,
  Gauge,
  Zap,
  Car,
  MapPin,
  Shield,
  Check,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function VehicleDetailPage() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : params.id?.[0];
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('period-1');

  const vehicle = id ? vehicles.find(v => v.id === id) : undefined;
  
  if (!vehicle) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-16">
          <div className="container-custom text-center">
            <h1 className="text-3xl font-display font-bold mb-4">Vehicle Not Found</h1>
            <p className="text-muted-foreground mb-6">The vehicle you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href="/vehicles">Browse All Vehicles</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const details = getVehicleWithDetails(vehicle);
  const selectedPeriodData = periods.find(p => p.id === selectedPeriod);
  const rentalTotal = vehicle.price_per_day ? vehicle.price_per_day * (selectedPeriodData?.days || 1) : 0;

  const specs = [
    { icon: Calendar, label: 'Year', value: vehicle.production_year },
    { icon: Gauge, label: 'Mileage', value: `${vehicle.mileage.toLocaleString()} mi` },
    { icon: Fuel, label: 'Engine', value: details.engineType?.name },
    { icon: Settings2, label: 'Transmission', value: details.transmissionType?.name },
    { icon: Car, label: 'Drive', value: details.driveType?.name },
    { icon: Zap, label: 'Horsepower', value: `${vehicle.horsepower} hp` },
    { icon: Users, label: 'Seats', value: vehicle.seats },
    { icon: MapPin, label: 'Body Type', value: details.bodyType?.name },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/vehicles" className="hover:text-foreground">Vehicles</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">
              {details.brand?.brand_name} {details.model?.model_name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Images & Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <div className="space-y-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-secondary">
                  <img 
                    src={vehicle.images[currentImage]} 
                    alt={`${details.brand?.brand_name} ${details.model?.model_name}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Navigation Arrows */}
                  {vehicle.images.length > 1 && (
                    <>
                      <button 
                        type="button"
                        onClick={() => setCurrentImage(i => i === 0 ? vehicle.images.length - 1 : i - 1)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setCurrentImage(i => i === vehicle.images.length - 1 ? 0 : i + 1)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    {vehicle.listing_type !== 'sale' && <Badge variant="rent">For Rent</Badge>}
                    {vehicle.listing_type !== 'rent' && <Badge variant="sale">For Sale</Badge>}
                  </div>

                  {/* Actions */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button 
                      type="button"
                      onClick={() => setIsFavorite(!isFavorite)}
                      className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                      aria-pressed={isFavorite}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-destructive text-destructive' : ''}`} />
                    </button>
                    <button 
                      type="button"
                      className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                      aria-label="Share this vehicle"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Thumbnails */}
                {vehicle.images.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide" role="group" aria-label="Image gallery">
                    {vehicle.images.map((image, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setCurrentImage(index)}
                        className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                          currentImage === index ? 'border-primary' : 'border-transparent'
                        }`}
                        aria-label={`View image ${index + 1}`}
                        aria-current={currentImage === index ? 'true' : undefined}
                      >
                        <img src={image} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Vehicle Info */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-muted-foreground">{details.brand?.brand_name}</p>
                    <h1 className="text-3xl md:text-4xl font-display font-bold">
                      {details.model?.model_name} {details.variant?.name}
                    </h1>
                  </div>
                  <Badge variant="available">{vehicle.status}</Badge>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-8">
                  {vehicle.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {specs.map((spec) => (
                    <div key={spec.label} className="p-4 rounded-xl bg-secondary/50 border border-border/50">
                      <spec.icon className="w-5 h-5 text-primary mb-2" />
                      <p className="text-sm text-muted-foreground">{spec.label}</p>
                      <p className="font-semibold">{spec.value}</p>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div>
                  <h2 className="text-xl font-display font-bold mb-4">Features & Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {vehicle.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-success" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Full Specifications */}
              <div>
                <h2 className="text-xl font-display font-bold mb-4">Full Specifications</h2>
                <div className="glass-card divide-y divide-border">
                  {[
                    { label: 'Brand', value: details.brand?.brand_name },
                    { label: 'Model', value: details.model?.model_name },
                    { label: 'Variant', value: details.variant?.name },
                    { label: 'Trim Level', value: details.variant?.trim_level },
                    { label: 'Production Year', value: vehicle.production_year },
                    { label: 'Body Type', value: details.bodyType?.name },
                    { label: 'Engine Type', value: details.engineType?.name },
                    { label: 'Transmission', value: details.transmissionType?.name },
                    { label: 'Drive Type', value: details.driveType?.name },
                    { label: 'Horsepower', value: `${vehicle.horsepower} hp` },
                    { label: 'Torque', value: `${vehicle.torque} lb-ft` },
                    { label: 'Fuel Capacity', value: vehicle.fuel_capacity ? `${vehicle.fuel_capacity} L` : 'Electric' },
                    { label: 'Fuel Efficiency', value: vehicle.fuel_capacity ? `${vehicle.fuel_efficiency} MPG` : `${vehicle.fuel_efficiency} MPGe` },
                    { label: 'Seats', value: vehicle.seats },
                    { label: 'Doors', value: vehicle.doors },
                    { label: 'Color', value: vehicle.color },
                    { label: 'Steering Position', value: vehicle.steering_position === 'left' ? 'Left-hand drive' : 'Right-hand drive' },
                    { label: 'Vehicle ID', value: vehicle.tech_id },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between py-3 px-4">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Pricing & Contact */}
            <div className="space-y-6">
              {/* Pricing Card */}
              <div className="glass-card p-6 sticky top-28">
                {/* Sale Price */}
                {vehicle.listing_type !== 'rent' && (
                  <div className="mb-6 pb-6 border-b border-border">
                    <p className="text-sm text-muted-foreground mb-1">Sale Price</p>
                    <p className="text-3xl font-display font-bold text-primary">
                      ${vehicle.price.toLocaleString()}
                    </p>
                  </div>
                )}

                {/* Rental Price */}
                {vehicle.price_per_day && (
                  <div className="mb-6">
                    <p className="text-sm text-muted-foreground mb-3">Rental Price</p>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-3xl font-display font-bold">${vehicle.price_per_day}</span>
                      <span className="text-muted-foreground">/ day</span>
                    </div>

                    <div className="mb-4">
                      <label className="text-sm font-medium mb-2 block">Rental Period</label>
                      <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {periods.map((period) => (
                            <SelectItem key={period.id} value={period.id}>
                              {period.name} ({period.days} {period.days === 1 ? 'day' : 'days'})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex justify-between py-3 border-t border-border">
                      <span className="text-muted-foreground">Total</span>
                      <span className="text-xl font-bold">${rentalTotal.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {/* CTA Buttons */}
                <div className="space-y-3">
                  {vehicle.listing_type !== 'rent' && (
                    <Button variant="hero" size="lg" className="w-full">
                      Buy Now
                    </Button>
                  )}
                  {vehicle.price_per_day && (
                    <Button variant={vehicle.listing_type === 'rent' ? 'hero' : 'outline'} size="lg" className="w-full">
                      Rent This Vehicle
                    </Button>
                  )}
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <Shield className="w-5 h-5 text-success" />
                    <span>Verified & Inspected Vehicle</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-success" />
                    <span>Free Cancellation (24h)</span>
                  </div>
                </div>
              </div>

              {/* Seller Card */}
              <div className="glass-card p-6">
                <h3 className="font-display font-bold mb-4">Contact Seller</h3>
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={details.seller?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop'}
                    alt={details.seller?.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{details.seller?.name}</p>
                    <p className="text-sm text-muted-foreground">Member since 2024</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    Call Seller
                  </Button>
                  <Button variant="outline" className="w-full gap-2">
                    <Mail className="w-4 h-4" />
                    Send Email
                  </Button>
                  <Button variant="outline" className="w-full gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Chat Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
