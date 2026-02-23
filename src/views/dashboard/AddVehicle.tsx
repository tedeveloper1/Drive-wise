"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Car, 
  Image, 
  DollarSign, 
  FileText,
  Plus,
  X,
  AlertTriangle
} from 'lucide-react';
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
import { useVehicles, NewVehicleInput } from '@/contexts/VehicleContext';
import { useAdmin } from '@/contexts/AdminContext';
import { PlanLimitBanner } from '@/components/dashboard/PlanLimitBanner';
import { UpgradeModal } from '@/components/dashboard/UpgradeModal';
import { toast } from 'sonner';

const steps = [
  { id: 1, label: 'Vehicle Info', icon: Car },
  { id: 2, label: 'Specifications', icon: FileText },
  { id: 3, label: 'Images & Features', icon: Image },
  { id: 4, label: 'Pricing', icon: DollarSign },
];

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

export default function AddVehicle() {
  const router = useRouter();
  const { 
    addVehicle, 
    currentUser,
    brands, 
    vehicleModels, 
    variants, 
    bodyTypes, 
    engineTypes, 
    transmissionTypes, 
    driveTypes 
  } = useVehicles();
  
  const { canUserAddVehicle, getUserVehicleLimit, getVehicleCountByUser, pricingPlans, users } = useAdmin();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  
  // Check if user can add vehicle based on plan limits
  const canAdd = currentUser ? canUserAddVehicle(currentUser.id) : false;
  const vehicleLimit = currentUser ? getUserVehicleLimit(currentUser.id) : 0;
  const vehicleCount = currentUser ? getVehicleCountByUser(currentUser.id) : 0;
  const isUnlimited = vehicleLimit === -1;
  
  // Get current user's plan
  const adminUser = users.find(u => u.id === currentUser?.id);
  const currentPlan = pricingPlans.find(p => p.id === adminUser?.plan_id);
  
  const [formData, setFormData] = useState({
    // Step 1: Vehicle Info
    brand_id: '',
    vehicle_model_id: '',
    variant_id: '',
    body_type_id: '',
    production_year: new Date().getFullYear(),
    color: '',
    mileage: 0,
    
    // Step 2: Specifications
    engine_type_id: '',
    transmission_type_id: '',
    drive_type_id: '',
    steering_position: 'left' as 'left' | 'right',
    horsepower: 0,
    torque: 0,
    fuel_capacity: 0,
    fuel_efficiency: 0,
    seats: 5,
    doors: 4,
    
    // Step 3: Images & Features
    images: [''] as string[],
    features: [] as string[],
    description: '',
    
    // Step 4: Pricing
    listing_type: 'sale' as 'sale' | 'rent' | 'both',
    price: 0,
    price_per_day: 0,
  });

  // Get filtered models based on selected brand
  const filteredModels = vehicleModels.filter(m => m.brand_id === formData.brand_id);
  // Get filtered variants based on selected model
  const filteredVariants = variants.filter(v => v.vehicle_model_id === formData.vehicle_model_id);

  const updateFormData = (field: string, value: unknown) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      // Reset dependent fields when parent changes
      if (field === 'brand_id') {
        updated.vehicle_model_id = '';
        updated.variant_id = '';
      }
      if (field === 'vehicle_model_id') {
        updated.variant_id = '';
      }
      return updated;
    });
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

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        if (!formData.brand_id || !formData.vehicle_model_id || !formData.body_type_id || !formData.color) {
          toast.error('Please fill in all required fields');
          return false;
        }
        break;
      case 2:
        if (!formData.engine_type_id || !formData.transmission_type_id || !formData.drive_type_id) {
          toast.error('Please fill in all required fields');
          return false;
        }
        break;
      case 3:
        if (formData.images.filter(img => img.trim()).length === 0) {
          toast.error('Please add at least one image');
          return false;
        }
        if (!formData.description.trim()) {
          toast.error('Please add a description');
          return false;
        }
        break;
      case 4:
        if (formData.price <= 0) {
          toast.error('Please enter a valid price');
          return false;
        }
        if ((formData.listing_type === 'rent' || formData.listing_type === 'both') && formData.price_per_day <= 0) {
          toast.error('Please enter a daily rental price');
          return false;
        }
        break;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (!validateStep()) return;

    const vehicleInput: NewVehicleInput = {
      brand_id: formData.brand_id,
      vehicle_model_id: formData.vehicle_model_id,
      variant_id: formData.variant_id || filteredVariants[0]?.id || 'var-1',
      body_type_id: formData.body_type_id,
      engine_type_id: formData.engine_type_id,
      transmission_type_id: formData.transmission_type_id,
      drive_type_id: formData.drive_type_id,
      description: formData.description,
      steering_position: formData.steering_position,
      production_year: formData.production_year,
      horsepower: formData.horsepower,
      torque: formData.torque,
      fuel_capacity: formData.fuel_capacity,
      color: formData.color,
      seats: formData.seats,
      doors: formData.doors,
      fuel_efficiency: formData.fuel_efficiency,
      price: formData.price,
      price_per_day: formData.listing_type !== 'sale' ? formData.price_per_day : undefined,
      mileage: formData.mileage,
      images: formData.images.filter(img => img.trim()),
      features: formData.features,
      listing_type: formData.listing_type,
    };

    addVehicle(vehicleInput);
    toast.success('Vehicle added successfully! It will be reviewed shortly.');
    router.push('/dashboard/vehicles');
  };

  // If user can't add vehicles, show upgrade prompt
  if (!canAdd) {
    return (
      <div>
        <div className="mb-8">
          <Button variant="ghost" onClick={() => router.push('/dashboard/vehicles')} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Vehicles
          </Button>
          <h1 className="text-2xl font-display font-bold">Add New Vehicle</h1>
          <p className="text-muted-foreground">List your car for sale or rent</p>
        </div>
        
        <div className="max-w-lg mx-auto text-center py-12">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Listing Limit Reached</h2>
          <p className="text-muted-foreground mb-6">
            You've used all {vehicleLimit} vehicle listings available on your {currentPlan?.name || 'current'} plan. 
            Upgrade to add more vehicles and unlock premium features.
          </p>
          <Button onClick={() => setShowUpgradeModal(true)} size="lg">
            Upgrade Your Plan
          </Button>
        </div>
        
        <UpgradeModal 
          open={showUpgradeModal} 
          onOpenChange={setShowUpgradeModal}
          reason="limit_reached"
        />
      </div>
    );
  }

  return (
    <div>
      {/* Plan Limit Banner */}
      <div className="mb-6">
        <PlanLimitBanner />
      </div>
      
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.push('/dashboard/vehicles')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Vehicles
        </Button>
        <h1 className="text-2xl font-display font-bold">Add New Vehicle</h1>
        <p className="text-muted-foreground">List your car for sale or rent</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    currentStep > step.id
                      ? 'bg-success text-success-foreground'
                      : currentStep === step.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <span className={`mt-2 text-xs font-medium hidden sm:block ${
                  currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-full h-1 mx-2 rounded ${
                    currentStep > step.id ? 'bg-success' : 'bg-secondary'
                  }`}
                  style={{ minWidth: '40px', maxWidth: '100px' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <div className="dashboard-card">
        {/* Step 1: Vehicle Info */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-6">Vehicle Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="brand">Brand *</Label>
                <Select value={formData.brand_id} onValueChange={(v) => updateFormData('brand_id', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select brand" />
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
                <Label htmlFor="model">Model *</Label>
                <Select 
                  value={formData.vehicle_model_id} 
                  onValueChange={(v) => updateFormData('vehicle_model_id', v)}
                  disabled={!formData.brand_id}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select model" />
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

              <div className="space-y-2">
                <Label htmlFor="variant">Variant</Label>
                <Select 
                  value={formData.variant_id} 
                  onValueChange={(v) => updateFormData('variant_id', v)}
                  disabled={!formData.vehicle_model_id}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select variant (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredVariants.map((variant) => (
                      <SelectItem key={variant.id} value={variant.id}>
                        {variant.name} - {variant.trim_level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bodyType">Body Type *</Label>
                <Select value={formData.body_type_id} onValueChange={(v) => updateFormData('body_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select body type" />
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
                <Label htmlFor="year">Production Year *</Label>
                <Input
                  type="number"
                  min="1990"
                  max={new Date().getFullYear() + 1}
                  value={formData.production_year}
                  onChange={(e) => updateFormData('production_year', parseInt(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="color">Color *</Label>
                <Select value={formData.color} onValueChange={(v) => updateFormData('color', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select color" />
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

              <div className="space-y-2">
                <Label htmlFor="mileage">Mileage (miles)</Label>
                <Input
                  type="number"
                  min="0"
                  value={formData.mileage}
                  onChange={(e) => updateFormData('mileage', parseInt(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Specifications */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-6">Technical Specifications</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="engine">Engine Type *</Label>
                <Select value={formData.engine_type_id} onValueChange={(v) => updateFormData('engine_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select engine" />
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
                <Label htmlFor="transmission">Transmission *</Label>
                <Select value={formData.transmission_type_id} onValueChange={(v) => updateFormData('transmission_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transmission" />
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
                <Label htmlFor="drive">Drive Type *</Label>
                <Select value={formData.drive_type_id} onValueChange={(v) => updateFormData('drive_type_id', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select drive type" />
                  </SelectTrigger>
                  <SelectContent>
                    {driveTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name} - {type.description}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="steering">Steering Position</Label>
                <Select 
                  value={formData.steering_position} 
                  onValueChange={(v) => updateFormData('steering_position', v as 'left' | 'right')}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="left">Left Hand Drive</SelectItem>
                    <SelectItem value="right">Right Hand Drive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="horsepower">Horsepower</Label>
                <Input
                  type="number"
                  min="0"
                  value={formData.horsepower}
                  onChange={(e) => updateFormData('horsepower', parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="torque">Torque (lb-ft)</Label>
                <Input
                  type="number"
                  min="0"
                  value={formData.torque}
                  onChange={(e) => updateFormData('torque', parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fuelCapacity">Fuel Capacity (L)</Label>
                <Input
                  type="number"
                  min="0"
                  value={formData.fuel_capacity}
                  onChange={(e) => updateFormData('fuel_capacity', parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fuelEfficiency">Fuel Efficiency (MPG)</Label>
                <Input
                  type="number"
                  min="0"
                  value={formData.fuel_efficiency}
                  onChange={(e) => updateFormData('fuel_efficiency', parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="seats">Seats</Label>
                <Input
                  type="number"
                  min="1"
                  max="12"
                  value={formData.seats}
                  onChange={(e) => updateFormData('seats', parseInt(e.target.value) || 5)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="doors">Doors</Label>
                <Input
                  type="number"
                  min="2"
                  max="6"
                  value={formData.doors}
                  onChange={(e) => updateFormData('doors', parseInt(e.target.value) || 4)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Images & Features */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-6">Images & Features</h2>
            
            {/* Images */}
            <div className="space-y-4">
              <Label>Vehicle Images * (Paste image URLs)</Label>
              {formData.images.map((url, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder="https://example.com/car-image.jpg"
                    value={url}
                    onChange={(e) => updateImageUrl(index, e.target.value)}
                  />
                  {formData.images.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeImageUrl(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addImageUrl}>
                <Plus className="w-4 h-4 mr-2" />
                Add Another Image
              </Button>

              {/* Image Previews */}
              {formData.images.filter(img => img.trim()).length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  {formData.images.filter(img => img.trim()).map((url, index) => (
                    <img
                      key={index}
                      src={url}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=Invalid+URL';
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Features */}
            <div className="space-y-4">
              <Label>Features</Label>
              <div className="flex flex-wrap gap-2">
                {featureOptions.map((feature) => (
                  <Badge
                    key={feature}
                    variant={formData.features.includes(feature) ? 'default' : 'outline'}
                    className="cursor-pointer transition-colors"
                    onClick={() => toggleFeature(feature)}
                  >
                    {formData.features.includes(feature) && <Check className="w-3 h-3 mr-1" />}
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                placeholder="Describe your vehicle's condition, history, and any special features..."
                rows={5}
                value={formData.description}
                onChange={(e) => updateFormData('description', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 4: Pricing */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-6">Listing Type & Pricing</h2>
            
            {/* Listing Type */}
            <div className="space-y-4">
              <Label>Listing Type *</Label>
              <RadioGroup
                value={formData.listing_type}
                onValueChange={(v) => updateFormData('listing_type', v as 'sale' | 'rent' | 'both')}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50">
                  <RadioGroupItem value="sale" id="sale" />
                  <Label htmlFor="sale" className="cursor-pointer flex-1">
                    <span className="font-medium">For Sale</span>
                    <p className="text-sm text-muted-foreground">Sell your vehicle</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50">
                  <RadioGroupItem value="rent" id="rent" />
                  <Label htmlFor="rent" className="cursor-pointer flex-1">
                    <span className="font-medium">For Rent</span>
                    <p className="text-sm text-muted-foreground">Rent out your vehicle</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50">
                  <RadioGroupItem value="both" id="both" />
                  <Label htmlFor="both" className="cursor-pointer flex-1">
                    <span className="font-medium">Both</span>
                    <p className="text-sm text-muted-foreground">Sale and rental options</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Pricing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="price">
                  {formData.listing_type === 'rent' ? 'Vehicle Value ($)' : 'Sale Price ($) *'}
                </Label>
                <Input
                  type="number"
                  min="0"
                  step="100"
                  value={formData.price}
                  onChange={(e) => updateFormData('price', parseInt(e.target.value) || 0)}
                />
              </div>

              {(formData.listing_type === 'rent' || formData.listing_type === 'both') && (
                <div className="space-y-2">
                  <Label htmlFor="pricePerDay">Daily Rental Price ($) *</Label>
                  <Input
                    type="number"
                    min="0"
                    step="10"
                    value={formData.price_per_day}
                    onChange={(e) => updateFormData('price_per_day', parseInt(e.target.value) || 0)}
                  />
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="p-4 bg-secondary/50 rounded-lg">
              <h3 className="font-semibold mb-2">Listing Summary</h3>
              <p className="text-sm text-muted-foreground">
                {formData.listing_type === 'sale' && `Your vehicle will be listed for sale at $${formData.price.toLocaleString()}`}
                {formData.listing_type === 'rent' && `Your vehicle will be available for rent at $${formData.price_per_day}/day`}
                {formData.listing_type === 'both' && `Your vehicle will be listed for sale at $${formData.price.toLocaleString()} or rent at $${formData.price_per_day}/day`}
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          {currentStep < 4 ? (
            <Button onClick={handleNext}>
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-success hover:bg-success/90">
              <Check className="w-4 h-4 mr-2" />
              Submit Listing
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
