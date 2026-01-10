import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { 
  Vehicle, 
  User, 
  vehicles as initialVehicles, 
  users as initialUsers,
  brands,
  vehicleModels,
  variants,
  bodyTypes,
  engineTypes,
  transmissionTypes,
  driveTypes,
  getVehicleWithDetails
} from '@/data/mockData';

// Generate unique ID
const generateId = () => `vehicle-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Types for new vehicle input
export interface NewVehicleInput {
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
  price: number;
  price_per_day?: number;
  mileage: number;
  images: string[];
  features: string[];
  listing_type: 'sale' | 'rent' | 'both';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
  created_at: string;
}

interface VehicleContextType {
  // State
  vehicles: Vehicle[];
  currentUser: User | null;
  favorites: string[];
  notifications: Notification[];
  
  // Vehicle CRUD
  addVehicle: (vehicle: NewVehicleInput) => Vehicle;
  updateVehicle: (id: string, updates: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => void;
  getVehicleById: (id: string) => Vehicle | undefined;
  getUserVehicles: () => Vehicle[];
  
  // Favorites
  toggleFavorite: (vehicleId: string) => void;
  isFavorite: (vehicleId: string) => boolean;
  getFavoriteVehicles: () => Vehicle[];
  
  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  getUnreadCount: () => number;
  
  // User
  updateUserProfile: (updates: Partial<User>) => void;
  
  // Computed helpers
  getVehicleDetails: (vehicle: Vehicle) => ReturnType<typeof getVehicleWithDetails>;
  
  // Reference data
  brands: typeof brands;
  vehicleModels: typeof vehicleModels;
  variants: typeof variants;
  bodyTypes: typeof bodyTypes;
  engineTypes: typeof engineTypes;
  transmissionTypes: typeof transmissionTypes;
  driveTypes: typeof driveTypes;
}

const VehicleContext = createContext<VehicleContextType | undefined>(undefined);

// Mock current user - in real app would come from auth
const mockCurrentUser = initialUsers[2]; // Michael Chen - regular user

// Initial notifications
const initialNotifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'New Inquiry',
    message: 'Someone is interested in your BMW M340i listing',
    type: 'info',
    read: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'notif-2',
    title: 'Rental Completed',
    message: 'Your BMW X5 rental period has ended. Rate your experience!',
    type: 'success',
    read: false,
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'notif-3',
    title: 'Price Drop Alert',
    message: 'A vehicle in your favorites has reduced its price',
    type: 'warning',
    read: false,
    created_at: new Date(Date.now() - 172800000).toISOString(),
  },
];

export function VehicleProvider({ children }: { children: ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [currentUser, setCurrentUser] = useState<User | null>(mockCurrentUser);
  const [favorites, setFavorites] = useState<string[]>(['vehicle-2', 'vehicle-4']);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  // Add vehicle
  const addVehicle = useCallback((input: NewVehicleInput): Vehicle => {
    const newVehicle: Vehicle = {
      ...input,
      id: generateId(),
      user_id: currentUser?.id || 'user-3',
      status: 'pending',
      tech_id: `AV-${Date.now()}`,
      created_at: new Date().toISOString().split('T')[0],
    };
    
    setVehicles(prev => [newVehicle, ...prev]);
    
    // Add notification
    setNotifications(prev => [{
      id: `notif-${Date.now()}`,
      title: 'Vehicle Listed',
      message: `Your vehicle has been submitted for review`,
      type: 'success',
      read: false,
      created_at: new Date().toISOString(),
    }, ...prev]);
    
    return newVehicle;
  }, [currentUser]);

  // Update vehicle
  const updateVehicle = useCallback((id: string, updates: Partial<Vehicle>) => {
    setVehicles(prev => 
      prev.map(v => v.id === id ? { ...v, ...updates } : v)
    );
  }, []);

  // Delete vehicle
  const deleteVehicle = useCallback((id: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
  }, []);

  // Get vehicle by ID
  const getVehicleById = useCallback((id: string) => {
    return vehicles.find(v => v.id === id);
  }, [vehicles]);

  // Get user's vehicles
  const getUserVehicles = useCallback(() => {
    if (!currentUser) return [];
    return vehicles.filter(v => v.user_id === currentUser.id);
  }, [vehicles, currentUser]);

  // Toggle favorite
  const toggleFavorite = useCallback((vehicleId: string) => {
    setFavorites(prev => 
      prev.includes(vehicleId)
        ? prev.filter(id => id !== vehicleId)
        : [...prev, vehicleId]
    );
  }, []);

  // Check if favorite
  const isFavorite = useCallback((vehicleId: string) => {
    return favorites.includes(vehicleId);
  }, [favorites]);

  // Get favorite vehicles
  const getFavoriteVehicles = useCallback(() => {
    return vehicles.filter(v => favorites.includes(v.id));
  }, [vehicles, favorites]);

  // Mark notification read
  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  // Mark all notifications read
  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  // Get unread count
  const getUnreadCount = useCallback(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  // Update user profile
  const updateUserProfile = useCallback((updates: Partial<User>) => {
    setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
  }, []);

  // Get vehicle with details
  const getVehicleDetails = useCallback((vehicle: Vehicle) => {
    return getVehicleWithDetails(vehicle);
  }, []);

  const value: VehicleContextType = {
    vehicles,
    currentUser,
    favorites,
    notifications,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    getVehicleById,
    getUserVehicles,
    toggleFavorite,
    isFavorite,
    getFavoriteVehicles,
    markNotificationRead,
    markAllNotificationsRead,
    getUnreadCount,
    updateUserProfile,
    getVehicleDetails,
    brands,
    vehicleModels,
    variants,
    bodyTypes,
    engineTypes,
    transmissionTypes,
    driveTypes,
  };

  return (
    <VehicleContext.Provider value={value}>
      {children}
    </VehicleContext.Provider>
  );
}

export function useVehicles() {
  const context = useContext(VehicleContext);
  if (context === undefined) {
    throw new Error('useVehicles must be used within a VehicleProvider');
  }
  return context;
}
