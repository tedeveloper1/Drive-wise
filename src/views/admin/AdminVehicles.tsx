"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/contexts/AdminContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Check, 
  X,
  Eye,
  Filter
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from 'sonner';

export default function AdminVehicles() {
  const { vehicles, brands, users, approveVehicle, rejectVehicle, updateVehicleStatus } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const filteredVehicles = vehicles.filter(vehicle => {
    const brand = brands.find(b => b.id === vehicle.brand_id);
    const matchesSearch = brand?.brand_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (id: string) => {
    approveVehicle(id);
    toast.success('Vehicle approved successfully');
  };

  const handleReject = (id: string) => {
    setSelectedVehicle(id);
    setShowDeleteDialog(true);
  };

  const confirmReject = () => {
    if (selectedVehicle) {
      rejectVehicle(selectedVehicle);
      toast.success('Vehicle rejected and removed');
      setShowDeleteDialog(false);
      setSelectedVehicle(null);
    }
  };

  const handleStatusChange = (id: string, status: string) => {
    updateVehicleStatus(id, status as any);
    toast.success(`Vehicle status updated to ${status}`);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Manage Vehicles</h1>
          <p className="text-muted-foreground">
            Review and manage all vehicle listings on the platform.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search vehicles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="rented">Rented</SelectItem>
            <SelectItem value="sold">Sold</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="dashboard-card text-center">
          <p className="text-2xl font-bold">{vehicles.length}</p>
          <p className="text-xs text-muted-foreground">Total</p>
        </div>
        <div className="dashboard-card text-center">
          <p className="text-2xl font-bold text-yellow-600">{vehicles.filter(v => v.status === 'pending').length}</p>
          <p className="text-xs text-muted-foreground">Pending</p>
        </div>
        <div className="dashboard-card text-center">
          <p className="text-2xl font-bold text-green-600">{vehicles.filter(v => v.status === 'available').length}</p>
          <p className="text-xs text-muted-foreground">Available</p>
        </div>
        <div className="dashboard-card text-center">
          <p className="text-2xl font-bold text-blue-600">{vehicles.filter(v => v.status === 'rented').length}</p>
          <p className="text-xs text-muted-foreground">Rented</p>
        </div>
        <div className="dashboard-card text-center">
          <p className="text-2xl font-bold text-purple-600">{vehicles.filter(v => v.status === 'sold').length}</p>
          <p className="text-xs text-muted-foreground">Sold</p>
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="dashboard-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Vehicle</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Owner</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Type</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Price</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.map((vehicle) => {
                const brand = brands.find(b => b.id === vehicle.brand_id);
                const owner = users.find(u => u.id === vehicle.user_id);
                
                return (
                  <tr key={vehicle.id} className="border-b border-border/50 hover:bg-secondary/30">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={vehicle.images[0]} 
                          alt={brand?.brand_name}
                          className="w-16 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium">{brand?.brand_name}</p>
                          <p className="text-xs text-muted-foreground">{vehicle.production_year}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <img 
                          src={owner?.avatar} 
                          alt={owner?.name}
                          className="w-6 h-6 rounded-full"
                        />
                        <span className="text-sm">{owner?.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="outline">{vehicle.listing_type}</Badge>
                    </td>
                    <td className="py-4 px-4 font-medium">
                      ${vehicle.price.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <Select 
                        value={vehicle.status} 
                        onValueChange={(value) => handleStatusChange(vehicle.id, value)}
                      >
                        <SelectTrigger className="w-32 h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="available">Available</SelectItem>
                          <SelectItem value="rented">Rented</SelectItem>
                          <SelectItem value="sold">Sold</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/vehicles/${vehicle.id}`}>
                            <Eye className="w-4 h-4" />
                          </Link>
                        </Button>
                        {vehicle.status === 'pending' && (
                          <>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                              onClick={() => handleApprove(vehicle.id)}
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => handleReject(vehicle.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleReject(vehicle.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No vehicles found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Vehicle</DialogTitle>
            <DialogDescription>
              Are you sure you want to reject and remove this vehicle listing? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmReject}>
              Reject & Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
