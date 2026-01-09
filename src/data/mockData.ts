// Mock Data based on the data models

export interface Brand {
  id: string;
  brand_name: string;
  brand_logo: string;
  brand_description: string;
  country: string;
  website: string;
}

export interface VehicleModel {
  id: string;
  brand_id: string;
  model_name: string;
  description: string;
  production_start_year: number;
  production_end_year: number | null;
  photo: string;
  status: 'active' | 'discontinued';
}

export interface Variant {
  id: string;
  vehicle_model_id: string;
  name: string;
  trim_level: string;
  photo: string;
  status: 'active' | 'inactive';
}

export interface BodyType {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface EngineType {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface TransmissionType {
  id: string;
  name: string;
  years_count: number;
  description: string;
}

export interface DriveType {
  id: string;
  name: string;
  description: string;
}

export interface DriverType {
  id: string;
  name: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'admin_spa' | 'user';
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
  phone?: string;
  created_at: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
}

export interface Period {
  id: string;
  name: string;
  description: string;
  days: number;
}

export interface State {
  id: string;
  name: string;
}

export interface Vehicle {
  id: string;
  user_id: string;
  brand_id: string;
  vehicle_model_id: string;
  variant_id: string;
  body_type_id: string;
  engine_type_id: string;
  transmission_type_id: string;
  drive_type_id: string;
  description: string;
  steering_position: 'left' | 'right';
  production_year: number;
  horsepower: number;
  torque: number;
  fuel_capacity: number;
  color: string;
  seats: number;
  doors: number;
  fuel_efficiency: number;
  status: 'available' | 'rented' | 'sold' | 'maintenance' | 'pending';
  price: number;
  price_per_day?: number;
  tech_id: string;
  mileage: number;
  images: string[];
  features: string[];
  listing_type: 'sale' | 'rent' | 'both';
  created_at: string;
}

// Brands
export const brands: Brand[] = [
  {
    id: 'brand-1',
    brand_name: 'BMW',
    brand_logo: 'https://images.unsplash.com/photo-1617886903355-9354bb57751f?w=200&h=200&fit=crop',
    brand_description: 'Bayerische Motoren Werke AG, commonly known as BMW, is a German multinational corporation known for luxury vehicles and motorcycles.',
    country: 'Germany',
    website: 'https://www.bmw.com',
  },
  {
    id: 'brand-2',
    brand_name: 'Mercedes-Benz',
    brand_logo: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=200&h=200&fit=crop',
    brand_description: 'Mercedes-Benz is a German global automobile marque and a division of Daimler AG, known for luxury vehicles.',
    country: 'Germany',
    website: 'https://www.mercedes-benz.com',
  },
  {
    id: 'brand-3',
    brand_name: 'Audi',
    brand_logo: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&h=200&fit=crop',
    brand_description: 'Audi AG is a German automotive manufacturer of luxury vehicles, known for their quattro all-wheel-drive system.',
    country: 'Germany',
    website: 'https://www.audi.com',
  },
  {
    id: 'brand-4',
    brand_name: 'Porsche',
    brand_logo: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=200&h=200&fit=crop',
    brand_description: 'Porsche AG is a German automobile manufacturer specializing in high-performance sports cars, SUVs, and sedans.',
    country: 'Germany',
    website: 'https://www.porsche.com',
  },
  {
    id: 'brand-5',
    brand_name: 'Tesla',
    brand_logo: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=200&h=200&fit=crop',
    brand_description: 'Tesla, Inc. is an American electric vehicle and clean energy company, pioneering the electric car revolution.',
    country: 'USA',
    website: 'https://www.tesla.com',
  },
  {
    id: 'brand-6',
    brand_name: 'Toyota',
    brand_logo: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=200&h=200&fit=crop',
    brand_description: 'Toyota Motor Corporation is a Japanese multinational automotive manufacturer, the largest automaker by production worldwide.',
    country: 'Japan',
    website: 'https://www.toyota.com',
  },
];

// Vehicle Models
export const vehicleModels: VehicleModel[] = [
  {
    id: 'model-1',
    brand_id: 'brand-1',
    model_name: '3 Series',
    description: 'The BMW 3 Series is a line of compact executive cars manufactured since 1975.',
    production_start_year: 2019,
    production_end_year: null,
    photo: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
    status: 'active',
  },
  {
    id: 'model-2',
    brand_id: 'brand-1',
    model_name: 'X5',
    description: 'The BMW X5 is a mid-size luxury SUV produced since 1999.',
    production_start_year: 2018,
    production_end_year: null,
    photo: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&h=600&fit=crop',
    status: 'active',
  },
  {
    id: 'model-3',
    brand_id: 'brand-2',
    model_name: 'E-Class',
    description: 'The Mercedes-Benz E-Class is a range of executive cars manufactured since 1953.',
    production_start_year: 2020,
    production_end_year: null,
    photo: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
    status: 'active',
  },
  {
    id: 'model-4',
    brand_id: 'brand-3',
    model_name: 'A4',
    description: 'The Audi A4 is a line of compact executive cars produced since 1994.',
    production_start_year: 2019,
    production_end_year: null,
    photo: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
    status: 'active',
  },
  {
    id: 'model-5',
    brand_id: 'brand-4',
    model_name: '911',
    description: 'The Porsche 911 is a two-door high-performance rear-engine sports car.',
    production_start_year: 2019,
    production_end_year: null,
    photo: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
    status: 'active',
  },
  {
    id: 'model-6',
    brand_id: 'brand-5',
    model_name: 'Model S',
    description: 'The Tesla Model S is a battery electric full-size luxury liftback.',
    production_start_year: 2021,
    production_end_year: null,
    photo: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop',
    status: 'active',
  },
];

// Variants
export const variants: Variant[] = [
  { id: 'var-1', vehicle_model_id: 'model-1', name: '330i', trim_level: 'Sport Line', photo: '', status: 'active' },
  { id: 'var-2', vehicle_model_id: 'model-1', name: 'M340i', trim_level: 'M Sport', photo: '', status: 'active' },
  { id: 'var-3', vehicle_model_id: 'model-2', name: 'xDrive40i', trim_level: 'M Sport', photo: '', status: 'active' },
  { id: 'var-4', vehicle_model_id: 'model-3', name: 'E350', trim_level: 'AMG Line', photo: '', status: 'active' },
  { id: 'var-5', vehicle_model_id: 'model-4', name: '45 TFSI', trim_level: 'S Line', photo: '', status: 'active' },
  { id: 'var-6', vehicle_model_id: 'model-5', name: 'Carrera S', trim_level: 'Sport Chrono', photo: '', status: 'active' },
  { id: 'var-7', vehicle_model_id: 'model-6', name: 'Plaid', trim_level: 'Performance', photo: '', status: 'active' },
];

// Body Types
export const bodyTypes: BodyType[] = [
  { id: 'body-1', name: 'Sedan', description: 'Four-door passenger car with separate trunk', icon: 'car' },
  { id: 'body-2', name: 'SUV', description: 'Sport Utility Vehicle with higher ground clearance', icon: 'truck' },
  { id: 'body-3', name: 'Coupe', description: 'Two-door car with fixed roof and sloping rear', icon: 'car-front' },
  { id: 'body-4', name: 'Hatchback', description: 'Car with rear door that swings upward', icon: 'car' },
  { id: 'body-5', name: 'Convertible', description: 'Car with retractable roof', icon: 'sun' },
  { id: 'body-6', name: 'Wagon', description: 'Extended roof with cargo area', icon: 'car' },
];

// Engine Types
export const engineTypes: EngineType[] = [
  { id: 'engine-1', name: 'Petrol', description: 'Internal combustion gasoline engine', icon: 'fuel' },
  { id: 'engine-2', name: 'Diesel', description: 'Diesel-powered compression ignition engine', icon: 'fuel' },
  { id: 'engine-3', name: 'Electric', description: 'Battery-powered electric motor', icon: 'zap' },
  { id: 'engine-4', name: 'Hybrid', description: 'Combined petrol and electric powertrain', icon: 'battery-charging' },
  { id: 'engine-5', name: 'Plug-in Hybrid', description: 'Hybrid with external charging capability', icon: 'plug' },
];

// Transmission Types
export const transmissionTypes: TransmissionType[] = [
  { id: 'trans-1', name: 'Automatic', years_count: 8, description: '8-speed automatic transmission' },
  { id: 'trans-2', name: 'Manual', years_count: 6, description: '6-speed manual transmission' },
  { id: 'trans-3', name: 'DCT', years_count: 7, description: '7-speed dual-clutch transmission' },
  { id: 'trans-4', name: 'CVT', years_count: 0, description: 'Continuously variable transmission' },
  { id: 'trans-5', name: 'Single Speed', years_count: 1, description: 'Single-speed for electric vehicles' },
];

// Drive Types
export const driveTypes: DriveType[] = [
  { id: 'drive-1', name: 'RWD', description: 'Rear-wheel drive' },
  { id: 'drive-2', name: 'FWD', description: 'Front-wheel drive' },
  { id: 'drive-3', name: 'AWD', description: 'All-wheel drive' },
  { id: 'drive-4', name: '4WD', description: 'Four-wheel drive' },
];

// Driver Types
export const driverTypes: DriverType[] = [
  { id: 'driver-1', name: 'Self-drive', description: 'Customer drives the vehicle' },
  { id: 'driver-2', name: 'Chauffeur', description: 'Professional driver included' },
];

// Users
export const users: User[] = [
  {
    id: 'user-1',
    name: 'John Anderson',
    email: 'john@autovault.com',
    password: 'hashed',
    role: 'admin_spa',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    phone: '+1 555-0101',
    created_at: '2024-01-15',
  },
  {
    id: 'user-2',
    name: 'Sarah Mitchell',
    email: 'sarah@autovault.com',
    password: 'hashed',
    role: 'admin',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    phone: '+1 555-0102',
    created_at: '2024-02-01',
  },
  {
    id: 'user-3',
    name: 'Michael Chen',
    email: 'michael@email.com',
    password: 'hashed',
    role: 'user',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    phone: '+1 555-0103',
    created_at: '2024-03-10',
  },
  {
    id: 'user-4',
    name: 'Emily Roberts',
    email: 'emily@email.com',
    password: 'hashed',
    role: 'user',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    phone: '+1 555-0104',
    created_at: '2024-03-15',
  },
];

// Pricing Plans
export const pricingPlans: PricingPlan[] = [
  {
    id: 'plan-1',
    name: 'Basic',
    description: 'Perfect for getting started',
    price: 0,
    features: ['List up to 3 vehicles', 'Basic analytics', 'Email support'],
  },
  {
    id: 'plan-2',
    name: 'Professional',
    description: 'Best for growing dealers',
    price: 49,
    features: ['List up to 25 vehicles', 'Advanced analytics', 'Priority support', 'Featured listings'],
  },
  {
    id: 'plan-3',
    name: 'Enterprise',
    description: 'For large dealerships',
    price: 199,
    features: ['Unlimited listings', 'Custom branding', 'API access', 'Dedicated account manager', 'Premium placement'],
  },
];

// Periods
export const periods: Period[] = [
  { id: 'period-1', name: 'Daily', description: 'Per day rental', days: 1 },
  { id: 'period-2', name: 'Weekly', description: '7 days rental', days: 7 },
  { id: 'period-3', name: 'Monthly', description: '30 days rental', days: 30 },
  { id: 'period-4', name: 'Yearly', description: '365 days rental', days: 365 },
];

// States
export const states: State[] = [
  { id: 'state-1', name: 'California' },
  { id: 'state-2', name: 'New York' },
  { id: 'state-3', name: 'Texas' },
  { id: 'state-4', name: 'Florida' },
  { id: 'state-5', name: 'Illinois' },
];

// Vehicles
export const vehicles: Vehicle[] = [
  {
    id: 'vehicle-1',
    user_id: 'user-3',
    brand_id: 'brand-1',
    vehicle_model_id: 'model-1',
    variant_id: 'var-2',
    body_type_id: 'body-1',
    engine_type_id: 'engine-1',
    transmission_type_id: 'trans-1',
    drive_type_id: 'drive-3',
    description: 'Stunning BMW M340i in pristine condition. This sports sedan delivers exhilarating performance with its turbocharged inline-6 engine. Features include M Sport package, premium sound system, and advanced driver assistance.',
    steering_position: 'left',
    production_year: 2023,
    horsepower: 382,
    torque: 369,
    fuel_capacity: 59,
    color: 'Alpine White',
    seats: 5,
    doors: 4,
    fuel_efficiency: 28,
    status: 'available',
    price: 58900,
    price_per_day: 189,
    tech_id: 'BMW-M340I-2023-001',
    mileage: 12500,
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&h=600&fit=crop',
    ],
    features: ['Sunroof', 'Navigation', 'Leather Seats', 'Apple CarPlay', 'Heated Seats', 'Premium Audio'],
    listing_type: 'both',
    created_at: '2024-06-01',
  },
  {
    id: 'vehicle-2',
    user_id: 'user-4',
    brand_id: 'brand-2',
    vehicle_model_id: 'model-3',
    variant_id: 'var-4',
    body_type_id: 'body-1',
    engine_type_id: 'engine-4',
    transmission_type_id: 'trans-1',
    drive_type_id: 'drive-3',
    description: 'Elegant Mercedes-Benz E-Class with AMG Line styling. This executive sedan combines luxury with efficiency through its mild-hybrid powertrain. Immaculate interior with MBUX infotainment system.',
    steering_position: 'left',
    production_year: 2024,
    horsepower: 255,
    torque: 295,
    fuel_capacity: 66,
    color: 'Obsidian Black',
    seats: 5,
    doors: 4,
    fuel_efficiency: 32,
    status: 'available',
    price: 67500,
    price_per_day: 225,
    tech_id: 'MB-E350-2024-001',
    mileage: 5200,
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
    ],
    features: ['Panoramic Roof', 'Burmester Audio', '360 Camera', 'Air Suspension', 'Massage Seats', 'Night Vision'],
    listing_type: 'sale',
    created_at: '2024-07-15',
  },
  {
    id: 'vehicle-3',
    user_id: 'user-3',
    brand_id: 'brand-4',
    vehicle_model_id: 'model-5',
    variant_id: 'var-6',
    body_type_id: 'body-3',
    engine_type_id: 'engine-1',
    transmission_type_id: 'trans-3',
    drive_type_id: 'drive-1',
    description: 'Iconic Porsche 911 Carrera S with Sport Chrono package. A pure driving experience with the legendary flat-six engine. Features include sport exhaust, PASM suspension, and premium leather interior.',
    steering_position: 'left',
    production_year: 2023,
    horsepower: 443,
    torque: 390,
    fuel_capacity: 64,
    color: 'GT Silver Metallic',
    seats: 4,
    doors: 2,
    fuel_efficiency: 24,
    status: 'available',
    price: 142000,
    price_per_day: 450,
    tech_id: 'POR-911CS-2023-001',
    mileage: 8900,
    images: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&h=600&fit=crop',
    ],
    features: ['Sport Chrono', 'Sport Exhaust', 'BOSE Audio', 'Adaptive Cruise', 'Carbon Fiber Trim', 'Launch Control'],
    listing_type: 'both',
    created_at: '2024-05-20',
  },
  {
    id: 'vehicle-4',
    user_id: 'user-4',
    brand_id: 'brand-5',
    vehicle_model_id: 'model-6',
    variant_id: 'var-7',
    body_type_id: 'body-1',
    engine_type_id: 'engine-3',
    transmission_type_id: 'trans-5',
    drive_type_id: 'drive-3',
    description: 'The ultimate Tesla Model S Plaid - the quickest production car ever made. Tri-motor all-wheel drive with 1,020 horsepower. Full self-driving capability and minimalist luxury interior.',
    steering_position: 'left',
    production_year: 2024,
    horsepower: 1020,
    torque: 1050,
    fuel_capacity: 0,
    color: 'Pearl White',
    seats: 5,
    doors: 4,
    fuel_efficiency: 120,
    status: 'available',
    price: 108990,
    price_per_day: 350,
    tech_id: 'TSL-MSP-2024-001',
    mileage: 3200,
    images: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551826152-d7248f90c537?w=800&h=600&fit=crop',
    ],
    features: ['Autopilot', '21" Wheels', 'Glass Roof', 'Premium Audio', 'Gaming Computer', 'Air Suspension'],
    listing_type: 'rent',
    created_at: '2024-08-01',
  },
  {
    id: 'vehicle-5',
    user_id: 'user-3',
    brand_id: 'brand-1',
    vehicle_model_id: 'model-2',
    variant_id: 'var-3',
    body_type_id: 'body-2',
    engine_type_id: 'engine-1',
    transmission_type_id: 'trans-1',
    drive_type_id: 'drive-3',
    description: 'Versatile BMW X5 xDrive40i with M Sport package. Perfect blend of luxury and capability. Third-row seating available, panoramic roof, and state-of-the-art iDrive infotainment.',
    steering_position: 'left',
    production_year: 2023,
    horsepower: 335,
    torque: 330,
    fuel_capacity: 83,
    color: 'Phytonic Blue',
    seats: 7,
    doors: 5,
    fuel_efficiency: 25,
    status: 'rented',
    price: 72900,
    price_per_day: 210,
    tech_id: 'BMW-X5-2023-001',
    mileage: 18700,
    images: [
      'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&h=600&fit=crop',
    ],
    features: ['3rd Row', 'Panoramic Roof', 'Gesture Control', 'Wireless Charging', 'Head-up Display', 'Premium Audio'],
    listing_type: 'both',
    created_at: '2024-04-10',
  },
  {
    id: 'vehicle-6',
    user_id: 'user-4',
    brand_id: 'brand-3',
    vehicle_model_id: 'model-4',
    variant_id: 'var-5',
    body_type_id: 'body-1',
    engine_type_id: 'engine-1',
    transmission_type_id: 'trans-3',
    drive_type_id: 'drive-3',
    description: 'Sophisticated Audi A4 45 TFSI quattro with S Line styling. Virtual cockpit, Matrix LED headlights, and advanced quattro all-wheel drive. The perfect executive daily driver.',
    steering_position: 'left',
    production_year: 2024,
    horsepower: 261,
    torque: 273,
    fuel_capacity: 54,
    color: 'Mythos Black',
    seats: 5,
    doors: 4,
    fuel_efficiency: 30,
    status: 'available',
    price: 49900,
    price_per_day: 155,
    tech_id: 'AUD-A4-2024-001',
    mileage: 2100,
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
    ],
    features: ['Virtual Cockpit', 'Matrix LED', 'Bang & Olufsen', 'Sport Suspension', 'Heated Steering', 'Wireless CarPlay'],
    listing_type: 'sale',
    created_at: '2024-08-15',
  },
];

// Helper functions to get related data
export const getBrand = (brandId: string): Brand | undefined => 
  brands.find(b => b.id === brandId);

export const getVehicleModel = (modelId: string): VehicleModel | undefined => 
  vehicleModels.find(m => m.id === modelId);

export const getVariant = (variantId: string): Variant | undefined => 
  variants.find(v => v.id === variantId);

export const getBodyType = (bodyTypeId: string): BodyType | undefined => 
  bodyTypes.find(b => b.id === bodyTypeId);

export const getEngineType = (engineTypeId: string): EngineType | undefined => 
  engineTypes.find(e => e.id === engineTypeId);

export const getTransmissionType = (transmissionTypeId: string): TransmissionType | undefined => 
  transmissionTypes.find(t => t.id === transmissionTypeId);

export const getDriveType = (driveTypeId: string): DriveType | undefined => 
  driveTypes.find(d => d.id === driveTypeId);

export const getUser = (userId: string): User | undefined => 
  users.find(u => u.id === userId);

export const getVehicleWithDetails = (vehicle: Vehicle) => ({
  ...vehicle,
  brand: getBrand(vehicle.brand_id),
  model: getVehicleModel(vehicle.vehicle_model_id),
  variant: getVariant(vehicle.variant_id),
  bodyType: getBodyType(vehicle.body_type_id),
  engineType: getEngineType(vehicle.engine_type_id),
  transmissionType: getTransmissionType(vehicle.transmission_type_id),
  driveType: getDriveType(vehicle.drive_type_id),
  seller: getUser(vehicle.user_id),
});

// Stats for dashboard
export const dashboardStats = {
  totalVehicles: vehicles.length,
  availableVehicles: vehicles.filter(v => v.status === 'available').length,
  rentedVehicles: vehicles.filter(v => v.status === 'rented').length,
  totalUsers: users.filter(u => u.role === 'user').length,
  totalBrands: brands.length,
  monthlyRevenue: 45680,
  totalBookings: 128,
  averageRating: 4.8,
};
