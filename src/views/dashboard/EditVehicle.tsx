"use client";
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, X, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useVehicles } from '@/contexts/VehicleContext';
import { toast } from 'sonner';

const colorOptions = [
  'Alpine White', 'Obsidian Black', 'Mineral Grey', 'Melbourne Red', 
  'San Marino Blue', 'Portimao Blue', 'Brooklyn Grey', 'Tanzanite Blue',
  'Pearl White', 'GT Silver', 'Racing Yellow', 'Guards Red'
];

const featureOptions = [
  'Sunroof', 'Navigation', 'Leather Seats', 'Apple CarPlay', 'Android Auto',
  'Heated Seats', 'Cooled Seats', 'Premium Audio', 'Backup Camera', '360 Camera',
  'Blind Spot Monitor', 'Lane Assist', 'Adaptive Cruise', 'Keyless Entry',
  'Push Start', 'Remote Start', 'Wireless Charging', 'Head-up Display',
  'Parking Sensors', 'Power Liftgate', 'Third Row Seating', 'Tow Package'
];

export default function EditVehicle() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : params.id?.[0];
  const router = useRouter();
  const { 
    getVehicleById, 
    updateVehicle,
    getVehicleDetails,
    brands, 
    vehicleModels, 
    variants, 
    bodyTypes, 
    engineTypes, 
    transmissionTypes, 
    driveTypes 
  } = useVehicles();

  const vehicle = id ? getVehicleById(id) : null;
  
  const [formData, setFormData] = useState({
    brand_id: '',
    vehicle_model_id: '',
    variant_id: '',
    body_type_id: '',
    engine_type_id: '',
    transmission_type_id: '',
    drive_type_id: '',
    description: '',
    steering_position: 'left' as 'left' | 'right',
    production_year: new Date().getFullYear(),
    horsepower: 0,
    torque: 0,
    fuel_capacity: 0,
    color: '',
    seats: 5,
    doors: 4,
    fuel_efficiency: 0,
    price: 0,
    price_per_day: 0,
    mileage: 0,
    images: [''] as string[],
    features: [] as string[],
    listing_type: 'sale' as 'sale' | 'rent' | 'both',
  });

  useEffect(() => {
    if (vehicle) {
      setFormData({
        brand_id: vehicle.brand_id,
        vehicle_model_id: vehicle.vehicle_model_id,
        variant_id: vehicle.variant_id,
        body_type_id: vehicle.body_type_id,
        engine_type_id: vehicle.engine_type_id,
        transmission_type_id: vehicle.transmission_type_id,
        drive_type_id: vehicle.drive_type_id,
        description: vehicle.description,
        steering_position: vehicle.steering_position,
        production_year: vehicle.production_year,
        horsepower: vehicle.horsepower,
        torque: vehicle.torque,
        fuel_capacity: vehicle.fuel_capacity,
        color: vehicle.color,
        seats: vehicle.seats,
        doors: vehicle.doors,
        fuel_efficiency: vehicle.fuel_efficiency,
        price: vehicle.price,
        price_per_day: vehicle.price_per_day || 0,
        mileage: vehicle.mileage,
        images: vehicle.images.length > 0 ? vehicle.images : [''],
        features: vehicle.features,
        listing_type: vehicle.listing_type,
      });
    }
  }, [vehicle]);

  if (!vehicle) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-semibold mb-2">Vehicle not found</h2>
        <p className="text-muted-foreground mb-4">The vehicle you're looking for doesn't exist.</p>
        <Button onClick={() => router.push('/dashboard/vehicles')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Vehicles
        </Button>
      </div>
    );
  }

  const details = getVehicleDetails(vehicle);
  const filteredModels = vehicleModels.filter(m => m.brand_id === formData.brand_id);
  const filteredVariants = variants.filter(v => v.vehicle_model_id === formData.vehicle_model_id);

  const updateFormData = (field: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addImageUrl = () => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, '']
    }));
  };

  const removeImageUrl = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const updateImageUrl = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.map((img, i) => i === index ? value : img)
    }));
  };

  const toggleFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const handleSave = () => {
    if (formData.price <= 0) {
      toast.error('Please enter a valid price');
      return;
    }

    updateVehicle(vehicle.id, {
      ...formData,
      images: formData.images.filter(img => img.trim()),
      price_per_day: formData.listing_type !== 'sale' ? formData.price_per_day : undefined,
    });
    
    toast.success('Vehicle updated successfully');
    router.push('/dashboard/vehicles');
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Button variant="ghost" onClick={() => router.push('/dashboard/vehicles')} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Vehicles
          </Button>
          <h1 className="text-2xl font-display font-bold">
            Edit {details.brand?.brand_name} {details.model?.model_name}
          </h1>
          <p className="text-muted-foreground">Update your vehicle listing</p>
        </div>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Basic Info */}
        <div className="dashboard-card">
          <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Brand</Label>
                <Select value={formData.brand_id} onValueChange={(v) => updateFormData('brand_id', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id}>
                        {brand.brand_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Model</Label>
                <Select value={formData.vehicle_model_id} onValueChange={(v) => updateFormData('vehicle_model_id', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredModels.map((model) => (
                      <SelectItem key={model.id} value={model.id}>
                        {model.model_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Body Type</Label>
                <Select value={formData.body_type_id} onValueChange={(v) => updateFormData('body_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {bodyTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Color</Label>
                <Select value={formData.color} onValueChange={(v) => updateFormData('color', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {colorOptions.map((color) => (
                      <SelectItem key={color} value={color}>
                        {color}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Year</Label>
                <Input
                  type="number"
                  value={formData.production_year}
                  onChange={(e) => updateFormData('production_year', parseInt(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label>Mileage</Label>
                <Input
                  type="number"
                  value={formData.mileage}
                  onChange={(e) => updateFormData('mileage', parseInt(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="dashboard-card">
          <h2 className="text-lg font-semibold mb-4">Specifications</h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Engine</Label>
                <Select value={formData.engine_type_id} onValueChange={(v) => updateFormData('engine_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {engineTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Transmission</Label>
                <Select value={formData.transmission_type_id} onValueChange={(v) => updateFormData('transmission_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {transmissionTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Drive Type</Label>
                <Select value={formData.drive_type_id} onValueChange={(v) => updateFormData('drive_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {driveTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>HP</Label>
                <Input
                  type="number"
                  value={formData.horsepower}
                  onChange={(e) => updateFormData('horsepower', parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="space-y-2">
                <Label>Torque</Label>
                <Input
                  type="number"
                  value={formData.torque}
                  onChange={(e) => updateFormData('torque', parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="space-y-2">
                <Label>Seats</Label>
                <Input
                  type="number"
                  value={formData.seats}
                  onChange={(e) => updateFormData('seats', parseInt(e.target.value) || 5)}
                />
              </div>
              <div className="space-y-2">
                <Label>Doors</Label>
                <Input
                  type="number"
                  value={formData.doors}
                  onChange={(e) => updateFormData('doors', parseInt(e.target.value) || 4)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="dashboard-card">
          <h2 className="text-lg font-semibold mb-4">Images</h2>
          
          <div className="space-y-3">
            {formData.images.map((url, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  placeholder="Image URL"
                  value={url}
                  onChange={(e) => updateImageUrl(index, e.target.value)}
                />
                {formData.images.length > 1 && (
                  <Button variant="outline" size="icon" onClick={() => removeImageUrl(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addImageUrl} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Image
            </Button>

            {formData.images.filter(img => img.trim()).length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-4">
                {formData.images.filter(img => img.trim()).map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-20 object-cover rounded border"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=Invalid';
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pricing */}
        <div className="dashboard-card">
          <h2 className="text-lg font-semibold mb-4">Listing & Pricing</h2>
          
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Listing Type</Label>
              <RadioGroup
                value={formData.listing_type}
                onValueChange={(v) => updateFormData('listing_type', v)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sale" id="edit-sale" />
                  <Label htmlFor="edit-sale">For Sale</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="rent" id="edit-rent" />
                  <Label htmlFor="edit-rent">For Rent</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="both" id="edit-both" />
                  <Label htmlFor="edit-both">Both</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Sale Price ($)</Label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => updateFormData('price', parseInt(e.target.value) || 0)}
                />
              </div>
              {formData.listing_type !== 'sale' && (
                <div className="space-y-2">
                  <Label>Daily Rate ($)</Label>
                  <Input
                    type="number"
                    value={formData.price_per_day}
                    onChange={(e) => updateFormData('price_per_day', parseInt(e.target.value) || 0)}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="dashboard-card lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Features</h2>
          <div className="flex flex-wrap gap-2">
            {featureOptions.map((feature) => (
              <Badge
                key={feature}
                variant={formData.features.includes(feature) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => toggleFeature(feature)}
              >
                {formData.features.includes(feature) && <Check className="w-3 h-3 mr-1" />}
                {feature}
              </Badge>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="dashboard-card lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Description</h2>
          <Textarea
            rows={4}
            value={formData.description}
            onChange={(e) => updateFormData('description', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
