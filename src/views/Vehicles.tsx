"use client";
import { useState, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { 
  vehicles, 
  brands, 
  bodyTypes, 
  engineTypes, 
  transmissionTypes, 
  driveTypes,
  getVehicleWithDetails 
} from '@/data/mockData';
import { 
  Search, 
  SlidersHorizontal, 
  Grid3X3, 
  List, 
  X, 
  ChevronRight,
  Home 
} from 'lucide-react';

export default function VehiclesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [yearRange, setYearRange] = useState([2018, 2024]);

  // Get filter values from URL
  const listingType = searchParams.get('type') || 'all';
  const selectedBrand = searchParams.get('brand') || '';
  const selectedBody = searchParams.get('body') || '';
  const selectedEngine = searchParams.get('engine') || '';
  const selectedTransmission = searchParams.get('transmission') || '';
  const selectedDrive = searchParams.get('drive') || '';
  const searchQuery = searchParams.get('q') || '';

  // Filter vehicles
  const filteredVehicles = useMemo(() => {
    return vehicles.filter(vehicle => {
      const details = getVehicleWithDetails(vehicle);
      
      // Listing type filter
      if (listingType !== 'all') {
        if (listingType === 'sale' && vehicle.listing_type === 'rent') return false;
        if (listingType === 'rent' && vehicle.listing_type === 'sale') return false;
      }

      // Brand filter
      if (selectedBrand && vehicle.brand_id !== selectedBrand) return false;

      // Body type filter
      if (selectedBody && vehicle.body_type_id !== selectedBody) return false;

      // Engine type filter
      if (selectedEngine && vehicle.engine_type_id !== selectedEngine) return false;

      // Transmission filter
      if (selectedTransmission && vehicle.transmission_type_id !== selectedTransmission) return false;

      // Drive type filter
      if (selectedDrive && vehicle.drive_type_id !== selectedDrive) return false;

      // Price filter
      if (vehicle.price < priceRange[0] || vehicle.price > priceRange[1]) return false;

      // Year filter
      if (vehicle.production_year < yearRange[0] || vehicle.production_year > yearRange[1]) return false;

      // Search query
      if (searchQuery) {
        const search = searchQuery.toLowerCase();
        const matchesBrand = details.brand?.brand_name.toLowerCase().includes(search);
        const matchesModel = details.model?.model_name.toLowerCase().includes(search);
        const matchesVariant = details.variant?.name.toLowerCase().includes(search);
        if (!matchesBrand && !matchesModel && !matchesVariant) return false;
      }

      return true;
    });
  }, [listingType, selectedBrand, selectedBody, selectedEngine, selectedTransmission, selectedDrive, priceRange, yearRange, searchQuery]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams?.toString() || '');
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    const q = newParams.toString();
    router.push(q ? `${pathname}?${q}` : pathname || '/vehicles');
  };

  const clearFilters = () => {
    router.push(pathname || '/vehicles');
    setPriceRange([0, 200000]);
    setYearRange([2018, 2024]);
  };

  const activeFiltersCount = [
    selectedBrand,
    selectedBody,
    selectedEngine,
    selectedTransmission,
    selectedDrive,
    listingType !== 'all' ? listingType : '',
  ].filter(Boolean).length;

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
            <span className="text-foreground">
              {listingType === 'rent' ? 'Rent a Car' : listingType === 'sale' ? 'Buy a Car' : 'All Vehicles'}
            </span>
          </nav>

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
              {listingType === 'rent' ? 'Vehicles for Rent' : listingType === 'sale' ? 'Vehicles for Sale' : 'All Vehicles'}
            </h1>
            <p className="text-muted-foreground">
              {filteredVehicles.length} vehicles found
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by brand, model, or variant..."
                className="pl-12 h-12"
                value={searchQuery}
                onChange={(e) => updateFilter('q', e.target.value)}
                aria-label="Search vehicles"
              />
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
                aria-controls="filters-sidebar"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
                {activeFiltersCount > 0 && (
                  <Badge variant="default" className="ml-1">{activeFiltersCount}</Badge>
                )}
              </Button>
              <div className="flex border border-border rounded-lg overflow-hidden" role="group" aria-label="View mode">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-3 transition-colors ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-secondary'}`}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-3 transition-colors ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-secondary'}`}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Listing Type Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { value: 'all', label: 'All Vehicles' },
              { value: 'sale', label: 'For Sale' },
              { value: 'rent', label: 'For Rent' },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => updateFilter('type', tab.value === 'all' ? '' : tab.value)}
                className={`filter-chip whitespace-nowrap ${listingType === tab.value || (!searchParams.get('type') && tab.value === 'all') ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex gap-8">
            {/* Filters Sidebar */}
            {showFilters && (
              <aside id="filters-sidebar" className="hidden lg:block w-72 flex-shrink-0" aria-label="Vehicle filters">
                <div className="glass-card p-6 sticky top-28">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display font-bold">Filters</h3>
                    {activeFiltersCount > 0 && (
                      <Button variant="ghost" size="sm" onClick={clearFilters}>
                        Clear All
                      </Button>
                    )}
                  </div>

                  <div className="space-y-6">
                    {/* Brand Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Brand</label>
                      <Select value={selectedBrand || "all"} onValueChange={(v) => updateFilter('brand', v === 'all' ? '' : v)}>
                        <SelectTrigger aria-label="Filter by brand">
                          <SelectValue placeholder="All Brands" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Brands</SelectItem>
                          {brands.map((brand) => (
                            <SelectItem key={brand.id} value={brand.id}>
                              {brand.brand_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Body Type Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Body Type</label>
                      <Select value={selectedBody || "all"} onValueChange={(v) => updateFilter('body', v === 'all' ? '' : v)}>
                        <SelectTrigger aria-label="Filter by body type">
                          <SelectValue placeholder="All Types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          {bodyTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Engine Type Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Engine Type</label>
                      <Select value={selectedEngine || "all"} onValueChange={(v) => updateFilter('engine', v === 'all' ? '' : v)}>
                        <SelectTrigger aria-label="Filter by engine type">
                          <SelectValue placeholder="All Engines" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Engines</SelectItem>
                          {engineTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Transmission Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Transmission</label>
                      <Select value={selectedTransmission || "all"} onValueChange={(v) => updateFilter('transmission', v === 'all' ? '' : v)}>
                        <SelectTrigger aria-label="Filter by transmission">
                          <SelectValue placeholder="All Types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          {transmissionTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Drive Type Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Drive Type</label>
                      <Select value={selectedDrive || "all"} onValueChange={(v) => updateFilter('drive', v === 'all' ? '' : v)}>
                        <SelectTrigger aria-label="Filter by drive type">
                          <SelectValue placeholder="All Types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          {driveTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Price Range */}
                    <div>
                      <label className="text-sm font-medium mb-4 block">
                        Price Range: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
                      </label>
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={200000}
                        step={5000}
                        className="mt-2"
                      />
                    </div>

                    {/* Year Range */}
                    <div>
                      <label className="text-sm font-medium mb-4 block">
                        Year: {yearRange[0]} - {yearRange[1]}
                      </label>
                      <Slider
                        value={yearRange}
                        onValueChange={setYearRange}
                        min={2015}
                        max={2024}
                        step={1}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              </aside>
            )}

            {/* Vehicle Grid */}
            <div className="flex-1">
              {/* Active Filters */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedBrand && (
                    <Badge variant="secondary" className="gap-1 pr-1">
                      {brands.find(b => b.id === selectedBrand)?.brand_name}
                      <button onClick={() => updateFilter('brand', '')} className="ml-1 hover:bg-foreground/10 rounded p-0.5">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                  {selectedBody && (
                    <Badge variant="secondary" className="gap-1 pr-1">
                      {bodyTypes.find(b => b.id === selectedBody)?.name}
                      <button onClick={() => updateFilter('body', '')} className="ml-1 hover:bg-foreground/10 rounded p-0.5">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                  {selectedEngine && (
                    <Badge variant="secondary" className="gap-1 pr-1">
                      {engineTypes.find(e => e.id === selectedEngine)?.name}
                      <button onClick={() => updateFilter('engine', '')} className="ml-1 hover:bg-foreground/10 rounded p-0.5">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                </div>
              )}

              {filteredVehicles.length > 0 ? (
                <div className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                  : 'space-y-4'
                }>
                  {filteredVehicles.map((vehicle, index) => (
                    <div 
                      key={vehicle.id}
                      className="animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <VehicleCard 
                        vehicle={vehicle} 
                        variant={viewMode === 'list' ? 'horizontal' : 'default'} 
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-24 h-24 rounded-full bg-secondary mx-auto flex items-center justify-center mb-6">
                    <Search className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-2">No vehicles found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters or search query
                  </p>
                  <Button onClick={clearFilters}>Clear All Filters</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
