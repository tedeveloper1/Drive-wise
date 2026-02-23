"use client";
import { useState } from 'react';
import { useAdmin } from '@/contexts/AdminContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Edit2, 
  Trash2,
  Cog,
  Settings2
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from 'sonner';

export default function AdminTransmissions() {
  const { transmissionTypes, addTransmissionType, updateTransmissionType, deleteTransmissionType, vehicles } = useAdmin();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingType, setEditingType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    years_count: 6,
    description: '',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      years_count: 6,
      description: '',
    });
    setEditingType(null);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error('Please enter a transmission type name');
      return;
    }

    if (editingType) {
      updateTransmissionType(editingType, formData);
      toast.success('Transmission type updated successfully');
    } else {
      addTransmissionType(formData);
      toast.success('Transmission type added successfully');
    }
    
    setShowAddDialog(false);
    resetForm();
  };

  const handleEdit = (transmissionType: typeof transmissionTypes[0]) => {
    setFormData({
      name: transmissionType.name,
      years_count: transmissionType.years_count,
      description: transmissionType.description,
    });
    setEditingType(transmissionType.id);
    setShowAddDialog(true);
  };

  const handleDelete = (id: string) => {
    const vehicleCount = vehicles.filter(v => v.transmission_type_id === id).length;
    if (vehicleCount > 0) {
      toast.error(`Cannot delete transmission type with ${vehicleCount} associated vehicles`);
      return;
    }
    deleteTransmissionType(id);
    toast.success('Transmission type deleted successfully');
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Transmission Types</h1>
          <p className="text-muted-foreground">
            Manage vehicle transmission types on the platform.
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={(open) => {
          setShowAddDialog(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Transmission
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingType ? 'Edit Transmission Type' : 'Add New Transmission Type'}</DialogTitle>
              <DialogDescription>
                {editingType ? 'Update the transmission type details.' : 'Add a new vehicle transmission type.'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Automatic"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="years_count">Speed Count</Label>
                <Input
                  id="years_count"
                  type="number"
                  min="0"
                  max="12"
                  value={formData.years_count}
                  onChange={(e) => setFormData({ ...formData, years_count: Number(e.target.value) })}
                  placeholder="e.g., 8"
                />
                <p className="text-xs text-muted-foreground">Number of gears/speeds (0 for CVT)</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of this transmission type..."
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setShowAddDialog(false);
                resetForm();
              }}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {editingType ? 'Update' : 'Add Transmission'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Transmission Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {transmissionTypes.map((transType) => {
          const vehicleCount = vehicles.filter(v => v.transmission_type_id === transType.id).length;
          
          return (
            <div key={transType.id} className="dashboard-card group text-center">
              <div className="p-4 rounded-xl bg-primary/10 text-primary inline-flex mb-4">
                <Settings2 className="w-10 h-10" />
              </div>
              
              <h3 className="font-semibold text-lg mb-1">{transType.name}</h3>
              <p className="text-sm text-primary font-medium mb-2">
                {transType.years_count === 0 ? 'Variable' : `${transType.years_count}-speed`}
              </p>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {transType.description}
              </p>
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <Badge variant="secondary">{vehicleCount} vehicles</Badge>
              </div>
              
              <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(transType)}>
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(transType.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
