"use client";
import { useState } from 'react';
import Link from 'next/link';
import { 
  Car, 
  PlusCircle, 
  Edit, 
  Trash2, 
  Eye, 
  MoreVertical,
  Grid3X3,
  List,
  Search,
  Filter,
  AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useVehicles } from '@/contexts/VehicleContext';
import { useAdmin } from '@/contexts/AdminContext';
import { PlanLimitBanner } from '@/components/dashboard/PlanLimitBanner';
import { UpgradeModal } from '@/components/dashboard/UpgradeModal';
import { toast } from 'sonner';

export default function MyVehicles() {
  const { getUserVehicles, getVehicleDetails, deleteVehicle, updateVehicle, currentUser } = useVehicles();
  const { canUserAddVehicle } = useAdmin();
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [vehicleToDelete, setVehicleToDelete] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const userVehicles = getUserVehicles();
  const canAdd = currentUser ? canUserAddVehicle(currentUser.id) : false;
  
  // Filter vehicles
  const filteredVehicles = userVehicles.filter(vehicle => {
    const details = getVehicleDetails(vehicle);
    const matchesSearch = search === '' || 
      `${details.brand?.brand_name} ${details.model?.model_name}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
    const matchesType = typeFilter === 'all' || vehicle.listing_type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleDelete = () => {
    if (vehicleToDelete) {
      deleteVehicle(vehicleToDelete);
      toast.success('Vehicle deleted successfully');
      setVehicleToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const handleStatusChange = (vehicleId: string, newStatus: 'available' | 'maintenance') => {
    updateVehicle(vehicleId, { status: newStatus });
    toast.success(`Vehicle status updated to ${newStatus}`);
  };

  const handleAddClick = () => {
    if (!canAdd) {
      setShowUpgradeModal(true);
    }
  };

  return (
    <div>
      {/* Plan Limit Banner */}
      <div className="mb-6">
        <PlanLimitBanner />
      </div>
      
      {/* Upgrade Modal */}
      <UpgradeModal 
        open={showUpgradeModal} 
        onOpenChange={setShowUpgradeModal}
        reason="limit_reached"
      />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold">My Vehicles</h1>
          <p className="text-muted-foreground">
            Manage your {userVehicles.length} listed vehicle{userVehicles.length !== 1 ? 's' : ''}
          </p>
        </div>
        {canAdd ? (
          <Button asChild>
            <Link href="/dashboard/add-vehicle">
              <PlusCircle className="w-4 h-4 mr-2" />
              Add Vehicle
            </Link>
          </Button>
        ) : (
          <Button onClick={handleAddClick}>
            <PlusCircle className="w-4 h-4 mr-2" />
            Add Vehicle
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search vehicles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="rented">Rented</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="sale">For Sale</SelectItem>
            <SelectItem value="rent">For Rent</SelectItem>
            <SelectItem value="both">Sale & Rent</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-1">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('list')}
            aria-label="List view"
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Vehicle Grid/List */}
      {filteredVehicles.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => {
              const details = getVehicleDetails(vehicle);
              return (
                <div key={vehicle.id} className="dashboard-card group">
                  <div className="relative mb-4">
                    <img
                      src={vehicle.images[0]}
                      alt={`${details.brand?.brand_name} ${details.model?.model_name}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge 
                        variant={
                          vehicle.status === 'available' ? 'available' : 
                          vehicle.status === 'rented' ? 'rented' : 'secondary'
                        }
                      >
                        {vehicle.status}
                      </Badge>
                      <Badge variant="outline" className="bg-background/80">
                        {vehicle.listing_type === 'both' ? 'Sale & Rent' : 
                         vehicle.listing_type === 'sale' ? 'For Sale' : 'For Rent'}
                      </Badge>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="secondary"
                          size="icon"
                          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/vehicles/${vehicle.id}`}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Listing
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/vehicles/${vehicle.id}/edit`}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {vehicle.status === 'available' && (
                          <DropdownMenuItem onClick={() => handleStatusChange(vehicle.id, 'maintenance')}>
                            Mark as Maintenance
                          </DropdownMenuItem>
                        )}
                        {vehicle.status === 'maintenance' && (
                          <DropdownMenuItem onClick={() => handleStatusChange(vehicle.id, 'available')}>
                            Mark as Available
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => {
                            setVehicleToDelete(vehicle.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">
                    {details.brand?.brand_name} {details.model?.model_name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {vehicle.production_year} • {details.variant?.name} • {vehicle.mileage.toLocaleString()} mi
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl font-bold">${vehicle.price.toLocaleString()}</p>
                      {vehicle.price_per_day && (
                        <p className="text-sm text-muted-foreground">${vehicle.price_per_day}/day</p>
                      )}
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/dashboard/vehicles/${vehicle.id}/edit`}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredVehicles.map((vehicle) => {
              const details = getVehicleDetails(vehicle);
              return (
                <div key={vehicle.id} className="dashboard-card flex flex-col sm:flex-row gap-4">
                  <img
                    src={vehicle.images[0]}
                    alt={`${details.brand?.brand_name} ${details.model?.model_name}`}
                    className="w-full sm:w-48 h-32 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {details.brand?.brand_name} {details.model?.model_name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {vehicle.production_year} • {details.variant?.name} • {vehicle.mileage.toLocaleString()} mi
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Badge 
                          variant={
                            vehicle.status === 'available' ? 'available' : 
                            vehicle.status === 'rented' ? 'rented' : 'secondary'
                          }
                        >
                          {vehicle.status}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {vehicle.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <p className="text-xl font-bold">${vehicle.price.toLocaleString()}</p>
                        {vehicle.price_per_day && (
                          <p className="text-sm text-muted-foreground">${vehicle.price_per_day}/day</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/vehicles/${vehicle.id}`}>
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Link>
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/dashboard/vehicles/${vehicle.id}/edit`}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Link>
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => {
                            setVehicleToDelete(vehicle.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        <div className="text-center py-16 dashboard-card">
          <Car className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No vehicles found</h3>
          <p className="text-muted-foreground mb-6">
            {userVehicles.length === 0 
              ? "You haven't listed any vehicles yet. Start by adding your first car!"
              : "No vehicles match your current filters."
            }
          </p>
          {userVehicles.length === 0 && (
            <Button asChild>
              <Link href="/dashboard/add-vehicle">
                <PlusCircle className="w-4 h-4 mr-2" />
                Add Your First Vehicle
              </Link>
            </Button>
          )}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Vehicle?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your vehicle listing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
