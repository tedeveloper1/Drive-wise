import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { 
  Brand, 
  VehicleModel, 
  Variant, 
  BodyType, 
  EngineType, 
  TransmissionType, 
  DriveType, 
  DriverType,
  User,
  PricingPlan,
  Period,
  State,
  Vehicle,
  brands as initialBrands,
  vehicleModels as initialVehicleModels,
  variants as initialVariants,
  bodyTypes as initialBodyTypes,
  engineTypes as initialEngineTypes,
  transmissionTypes as initialTransmissionTypes,
  driveTypes as initialDriveTypes,
  driverTypes as initialDriverTypes,
  users as initialUsers,
  pricingPlans as initialPricingPlans,
  periods as initialPeriods,
  states as initialStates,
  vehicles as initialVehicles,
} from '@/data/mockData';

// Generate unique ID
const generateId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Extended User with plan
export interface ExtendedUser extends User {
  plan_id: string;
  vehicles_count: number;
}

// Extended Pricing Plan with limits
export interface ExtendedPricingPlan extends PricingPlan {
  vehicle_limit: number;
  is_active: boolean;
}

// Analytics data
export interface AnalyticsData {
  totalRevenue: number;
  monthlyRevenue: number[];
  totalUsers: number;
  activeUsers: number;
  totalVehicles: number;
  vehiclesByStatus: { status: string; count: number }[];
  vehiclesByType: { type: string; count: number }[];
  topBrands: { brand: string; count: number }[];
  recentActivity: { action: string; user: string; date: string }[];
}

interface AdminContextType {
  // State
  brands: Brand[];
  vehicleModels: VehicleModel[];
  variants: Variant[];
  bodyTypes: BodyType[];
  engineTypes: EngineType[];
  transmissionTypes: TransmissionType[];
  driveTypes: DriveType[];
  driverTypes: DriverType[];
  users: ExtendedUser[];
  pricingPlans: ExtendedPricingPlan[];
  periods: Period[];
  states: State[];
  vehicles: Vehicle[];
  analytics: AnalyticsData;
  
  // Brand CRUD
  addBrand: (brand: Omit<Brand, 'id'>) => Brand;
  updateBrand: (id: string, updates: Partial<Brand>) => void;
  deleteBrand: (id: string) => void;
  
  // Vehicle Model CRUD
  addVehicleModel: (model: Omit<VehicleModel, 'id'>) => VehicleModel;
  updateVehicleModel: (id: string, updates: Partial<VehicleModel>) => void;
  deleteVehicleModel: (id: string) => void;
  
  // Variant CRUD
  addVariant: (variant: Omit<Variant, 'id'>) => Variant;
  updateVariant: (id: string, updates: Partial<Variant>) => void;
  deleteVariant: (id: string) => void;
  
  // Body Type CRUD
  addBodyType: (bodyType: Omit<BodyType, 'id'>) => BodyType;
  updateBodyType: (id: string, updates: Partial<BodyType>) => void;
  deleteBodyType: (id: string) => void;
  
  // Engine Type CRUD
  addEngineType: (engineType: Omit<EngineType, 'id'>) => EngineType;
  updateEngineType: (id: string, updates: Partial<EngineType>) => void;
  deleteEngineType: (id: string) => void;
  
  // Transmission Type CRUD
  addTransmissionType: (transmissionType: Omit<TransmissionType, 'id'>) => TransmissionType;
  updateTransmissionType: (id: string, updates: Partial<TransmissionType>) => void;
  deleteTransmissionType: (id: string) => void;
  
  // Drive Type CRUD
  addDriveType: (driveType: Omit<DriveType, 'id'>) => DriveType;
  updateDriveType: (id: string, updates: Partial<DriveType>) => void;
  deleteDriveType: (id: string) => void;
  
  // Driver Type CRUD
  addDriverType: (driverType: Omit<DriverType, 'id'>) => DriverType;
  updateDriverType: (id: string, updates: Partial<DriverType>) => void;
  deleteDriverType: (id: string) => void;
  
  // User Management
  updateUser: (id: string, updates: Partial<ExtendedUser>) => void;
  toggleUserStatus: (id: string) => void;
  updateUserPlan: (userId: string, planId: string) => void;
  deleteUser: (id: string) => void;
  
  // Pricing Plan CRUD
  addPricingPlan: (plan: Omit<ExtendedPricingPlan, 'id'>) => ExtendedPricingPlan;
  updatePricingPlan: (id: string, updates: Partial<ExtendedPricingPlan>) => void;
  deletePricingPlan: (id: string) => void;
  
  // Period CRUD
  addPeriod: (period: Omit<Period, 'id'>) => Period;
  updatePeriod: (id: string, updates: Partial<Period>) => void;
  deletePeriod: (id: string) => void;
  
  // State CRUD
  addState: (state: Omit<State, 'id'>) => State;
  updateState: (id: string, updates: Partial<State>) => void;
  deleteState: (id: string) => void;
  
  // Vehicle Management (Admin)
  approveVehicle: (id: string) => void;
  rejectVehicle: (id: string) => void;
  updateVehicleStatus: (id: string, status: Vehicle['status']) => void;
  
  // Helpers
  getUserVehicleLimit: (userId: string) => number;
  canUserAddVehicle: (userId: string) => boolean;
  getVehicleCountByUser: (userId: string) => number;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Initial extended pricing plans with limits
const extendedPricingPlans: ExtendedPricingPlan[] = [
  {
    id: 'plan-1',
    name: 'Freemium',
    description: 'Get started for free',
    price: 0,
    features: ['List up to 3 vehicles', 'Basic analytics', 'Email support', 'Standard listings'],
    vehicle_limit: 3,
    is_active: true,
  },
  {
    id: 'plan-2',
    name: 'Standard',
    description: 'Perfect for growing sellers',
    price: 29,
    features: ['List up to 7 vehicles', 'Advanced analytics', 'Priority support', 'Featured listings', 'Social sharing'],
    vehicle_limit: 7,
    is_active: true,
  },
  {
    id: 'plan-3',
    name: 'Premium',
    description: 'Full access for professionals',
    price: 99,
    features: ['Unlimited listings', 'Premium analytics', 'Dedicated support', 'Top placement', 'API access', 'Custom branding'],
    vehicle_limit: -1, // Unlimited
    is_active: true,
  },
];

// Extend users with plan
const extendedUsers: ExtendedUser[] = initialUsers.map(user => ({
  ...user,
  plan_id: user.role === 'admin_spa' || user.role === 'admin' ? 'plan-3' : 'plan-1',
  vehicles_count: initialVehicles.filter(v => v.user_id === user.id).length,
}));

// Initial analytics
const initialAnalytics: AnalyticsData = {
  totalRevenue: 245680,
  monthlyRevenue: [18500, 22300, 19800, 28400, 31200, 35600, 29800, 32100, 38900, 42300, 45600, 48200],
  totalUsers: initialUsers.length,
  activeUsers: initialUsers.filter(u => u.status === 'active').length,
  totalVehicles: initialVehicles.length,
  vehiclesByStatus: [
    { status: 'available', count: initialVehicles.filter(v => v.status === 'available').length },
    { status: 'rented', count: initialVehicles.filter(v => v.status === 'rented').length },
    { status: 'sold', count: initialVehicles.filter(v => v.status === 'sold').length },
    { status: 'pending', count: initialVehicles.filter(v => v.status === 'pending').length },
  ],
  vehiclesByType: [
    { type: 'Sale', count: initialVehicles.filter(v => v.listing_type === 'sale').length },
    { type: 'Rent', count: initialVehicles.filter(v => v.listing_type === 'rent').length },
    { type: 'Both', count: initialVehicles.filter(v => v.listing_type === 'both').length },
  ],
  topBrands: initialBrands.slice(0, 5).map(b => ({
    brand: b.brand_name,
    count: initialVehicles.filter(v => v.brand_id === b.id).length,
  })),
  recentActivity: [
    { action: 'New vehicle listed', user: 'Michael Chen', date: '2024-01-10' },
    { action: 'Vehicle approved', user: 'Admin', date: '2024-01-10' },
    { action: 'User registered', user: 'Emily Roberts', date: '2024-01-09' },
    { action: 'Vehicle rented', user: 'Michael Chen', date: '2024-01-08' },
    { action: 'Plan upgraded', user: 'Emily Roberts', date: '2024-01-07' },
  ],
};

export function AdminProvider({ children }: { children: ReactNode }) {
  const [brands, setBrands] = useState<Brand[]>(initialBrands);
  const [vehicleModels, setVehicleModels] = useState<VehicleModel[]>(initialVehicleModels);
  const [variants, setVariants] = useState<Variant[]>(initialVariants);
  const [bodyTypes, setBodyTypes] = useState<BodyType[]>(initialBodyTypes);
  const [engineTypes, setEngineTypes] = useState<EngineType[]>(initialEngineTypes);
  const [transmissionTypes, setTransmissionTypes] = useState<TransmissionType[]>(initialTransmissionTypes);
  const [driveTypes, setDriveTypes] = useState<DriveType[]>(initialDriveTypes);
  const [driverTypes, setDriverTypes] = useState<DriverType[]>(initialDriverTypes);
  const [users, setUsers] = useState<ExtendedUser[]>(extendedUsers);
  const [pricingPlans, setPricingPlans] = useState<ExtendedPricingPlan[]>(extendedPricingPlans);
  const [periods, setPeriods] = useState<Period[]>(initialPeriods);
  const [states, setStates] = useState<State[]>(initialStates);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [analytics] = useState<AnalyticsData>(initialAnalytics);

  // Brand CRUD
  const addBrand = useCallback((brand: Omit<Brand, 'id'>): Brand => {
    const newBrand = { ...brand, id: generateId('brand') };
    setBrands(prev => [...prev, newBrand]);
    return newBrand;
  }, []);

  const updateBrand = useCallback((id: string, updates: Partial<Brand>) => {
    setBrands(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  }, []);

  const deleteBrand = useCallback((id: string) => {
    setBrands(prev => prev.filter(b => b.id !== id));
  }, []);

  // Vehicle Model CRUD
  const addVehicleModel = useCallback((model: Omit<VehicleModel, 'id'>): VehicleModel => {
    const newModel = { ...model, id: generateId('model') };
    setVehicleModels(prev => [...prev, newModel]);
    return newModel;
  }, []);

  const updateVehicleModel = useCallback((id: string, updates: Partial<VehicleModel>) => {
    setVehicleModels(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  }, []);

  const deleteVehicleModel = useCallback((id: string) => {
    setVehicleModels(prev => prev.filter(m => m.id !== id));
  }, []);

  // Variant CRUD
  const addVariant = useCallback((variant: Omit<Variant, 'id'>): Variant => {
    const newVariant = { ...variant, id: generateId('var') };
    setVariants(prev => [...prev, newVariant]);
    return newVariant;
  }, []);

  const updateVariant = useCallback((id: string, updates: Partial<Variant>) => {
    setVariants(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v));
  }, []);

  const deleteVariant = useCallback((id: string) => {
    setVariants(prev => prev.filter(v => v.id !== id));
  }, []);

  // Body Type CRUD
  const addBodyType = useCallback((bodyType: Omit<BodyType, 'id'>): BodyType => {
    const newBodyType = { ...bodyType, id: generateId('body') };
    setBodyTypes(prev => [...prev, newBodyType]);
    return newBodyType;
  }, []);

  const updateBodyType = useCallback((id: string, updates: Partial<BodyType>) => {
    setBodyTypes(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  }, []);

  const deleteBodyType = useCallback((id: string) => {
    setBodyTypes(prev => prev.filter(b => b.id !== id));
  }, []);

  // Engine Type CRUD
  const addEngineType = useCallback((engineType: Omit<EngineType, 'id'>): EngineType => {
    const newEngineType = { ...engineType, id: generateId('engine') };
    setEngineTypes(prev => [...prev, newEngineType]);
    return newEngineType;
  }, []);

  const updateEngineType = useCallback((id: string, updates: Partial<EngineType>) => {
    setEngineTypes(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  }, []);

  const deleteEngineType = useCallback((id: string) => {
    setEngineTypes(prev => prev.filter(e => e.id !== id));
  }, []);

  // Transmission Type CRUD
  const addTransmissionType = useCallback((transmissionType: Omit<TransmissionType, 'id'>): TransmissionType => {
    const newTransmissionType = { ...transmissionType, id: generateId('trans') };
    setTransmissionTypes(prev => [...prev, newTransmissionType]);
    return newTransmissionType;
  }, []);

  const updateTransmissionType = useCallback((id: string, updates: Partial<TransmissionType>) => {
    setTransmissionTypes(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const deleteTransmissionType = useCallback((id: string) => {
    setTransmissionTypes(prev => prev.filter(t => t.id !== id));
  }, []);

  // Drive Type CRUD
  const addDriveType = useCallback((driveType: Omit<DriveType, 'id'>): DriveType => {
    const newDriveType = { ...driveType, id: generateId('drive') };
    setDriveTypes(prev => [...prev, newDriveType]);
    return newDriveType;
  }, []);

  const updateDriveType = useCallback((id: string, updates: Partial<DriveType>) => {
    setDriveTypes(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  }, []);

  const deleteDriveType = useCallback((id: string) => {
    setDriveTypes(prev => prev.filter(d => d.id !== id));
  }, []);

  // Driver Type CRUD
  const addDriverType = useCallback((driverType: Omit<DriverType, 'id'>): DriverType => {
    const newDriverType = { ...driverType, id: generateId('driver') };
    setDriverTypes(prev => [...prev, newDriverType]);
    return newDriverType;
  }, []);

  const updateDriverType = useCallback((id: string, updates: Partial<DriverType>) => {
    setDriverTypes(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  }, []);

  const deleteDriverType = useCallback((id: string) => {
    setDriverTypes(prev => prev.filter(d => d.id !== id));
  }, []);

  // User Management
  const updateUser = useCallback((id: string, updates: Partial<ExtendedUser>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
  }, []);

  const toggleUserStatus = useCallback((id: string) => {
    setUsers(prev => prev.map(u => 
      u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
    ));
  }, []);

  const updateUserPlan = useCallback((userId: string, planId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, plan_id: planId } : u));
  }, []);

  const deleteUser = useCallback((id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  }, []);

  // Pricing Plan CRUD
  const addPricingPlan = useCallback((plan: Omit<ExtendedPricingPlan, 'id'>): ExtendedPricingPlan => {
    const newPlan = { ...plan, id: generateId('plan') };
    setPricingPlans(prev => [...prev, newPlan]);
    return newPlan;
  }, []);

  const updatePricingPlan = useCallback((id: string, updates: Partial<ExtendedPricingPlan>) => {
    setPricingPlans(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePricingPlan = useCallback((id: string) => {
    setPricingPlans(prev => prev.filter(p => p.id !== id));
  }, []);

  // Period CRUD
  const addPeriod = useCallback((period: Omit<Period, 'id'>): Period => {
    const newPeriod = { ...period, id: generateId('period') };
    setPeriods(prev => [...prev, newPeriod]);
    return newPeriod;
  }, []);

  const updatePeriod = useCallback((id: string, updates: Partial<Period>) => {
    setPeriods(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePeriod = useCallback((id: string) => {
    setPeriods(prev => prev.filter(p => p.id !== id));
  }, []);

  // State CRUD
  const addState = useCallback((state: Omit<State, 'id'>): State => {
    const newState = { ...state, id: generateId('state') };
    setStates(prev => [...prev, newState]);
    return newState;
  }, []);

  const updateState = useCallback((id: string, updates: Partial<State>) => {
    setStates(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const deleteState = useCallback((id: string) => {
    setStates(prev => prev.filter(s => s.id !== id));
  }, []);

  // Vehicle Management (Admin)
  const approveVehicle = useCallback((id: string) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, status: 'available' } : v));
  }, []);

  const rejectVehicle = useCallback((id: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
  }, []);

  const updateVehicleStatus = useCallback((id: string, status: Vehicle['status']) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, status } : v));
  }, []);

  // Helpers
  const getUserVehicleLimit = useCallback((userId: string): number => {
    const user = users.find(u => u.id === userId);
    if (!user) return 0;
    const plan = pricingPlans.find(p => p.id === user.plan_id);
    return plan?.vehicle_limit ?? 0;
  }, [users, pricingPlans]);

  const canUserAddVehicle = useCallback((userId: string): boolean => {
    const limit = getUserVehicleLimit(userId);
    if (limit === -1) return true; // Unlimited
    const count = vehicles.filter(v => v.user_id === userId).length;
    return count < limit;
  }, [getUserVehicleLimit, vehicles]);

  const getVehicleCountByUser = useCallback((userId: string): number => {
    return vehicles.filter(v => v.user_id === userId).length;
  }, [vehicles]);

  const value: AdminContextType = {
    brands,
    vehicleModels,
    variants,
    bodyTypes,
    engineTypes,
    transmissionTypes,
    driveTypes,
    driverTypes,
    users,
    pricingPlans,
    periods,
    states,
    vehicles,
    analytics,
    addBrand,
    updateBrand,
    deleteBrand,
    addVehicleModel,
    updateVehicleModel,
    deleteVehicleModel,
    addVariant,
    updateVariant,
    deleteVariant,
    addBodyType,
    updateBodyType,
    deleteBodyType,
    addEngineType,
    updateEngineType,
    deleteEngineType,
    addTransmissionType,
    updateTransmissionType,
    deleteTransmissionType,
    addDriveType,
    updateDriveType,
    deleteDriveType,
    addDriverType,
    updateDriverType,
    deleteDriverType,
    updateUser,
    toggleUserStatus,
    updateUserPlan,
    deleteUser,
    addPricingPlan,
    updatePricingPlan,
    deletePricingPlan,
    addPeriod,
    updatePeriod,
    deletePeriod,
    addState,
    updateState,
    deleteState,
    approveVehicle,
    rejectVehicle,
    updateVehicleStatus,
    getUserVehicleLimit,
    canUserAddVehicle,
    getVehicleCountByUser,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
