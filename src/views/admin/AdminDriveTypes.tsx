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
  CircleDot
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

export default function AdminDriveTypes() {
  const { driveTypes, addDriveType, updateDriveType, deleteDriveType, vehicles } = useAdmin();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingType, setEditingType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
    });
    setEditingType(null);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error('Please enter a drive type name');
      return;
    }

    if (editingType) {
      updateDriveType(editingType, formData);
      toast.success('Drive type updated successfully');
    } else {
      addDriveType(formData);
      toast.success('Drive type added successfully');
    }
    
    setShowAddDialog(false);
    resetForm();
  };

  const handleEdit = (driveType: typeof driveTypes[0]) => {
    setFormData({
      name: driveType.name,
      description: driveType.description,
    });
    setEditingType(driveType.id);
    setShowAddDialog(true);
  };

  const handleDelete = (id: string) => {
    const vehicleCount = vehicles.filter(v => v.drive_type_id === id).length;
    if (vehicleCount > 0) {
      toast.error(`Cannot delete drive type with ${vehicleCount} associated vehicles`);
      return;
    }
    deleteDriveType(id);
    toast.success('Drive type deleted successfully');
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Drive Types</h1>
          <p className="text-muted-foreground">
            Manage vehicle drive configurations (FWD, RWD, AWD, 4WD).
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={(open) => {
          setShowAddDialog(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Drive Type
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingType ? 'Edit Drive Type' : 'Add New Drive Type'}</DialogTitle>
              <DialogDescription>
                {editingType ? 'Update the drive type details.' : 'Add a new vehicle drive type.'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., AWD"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of this drive type..."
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
                {editingType ? 'Update' : 'Add Drive Type'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Drive Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {driveTypes.map((driveType) => {
          const vehicleCount = vehicles.filter(v => v.drive_type_id === driveType.id).length;
          
          return (
            <div key={driveType.id} className="dashboard-card group text-center">
              <div className="p-4 rounded-xl bg-primary/10 text-primary inline-flex mb-4">
                <CircleDot className="w-10 h-10" />
              </div>
              
              <h3 className="font-display font-bold text-2xl mb-1">{driveType.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {driveType.description}
              </p>
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <Badge variant="secondary">{vehicleCount} vehicles</Badge>
              </div>
              
              <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(driveType)}>
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(driveType.id)}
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
