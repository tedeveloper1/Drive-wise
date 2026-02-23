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
  Fuel,
  Zap,
  BatteryCharging,
  Plug,
  Flame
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

const getEngineIcon = (name: string, size: number = 24) => {
  const iconProps = { size, className: "text-current" };
  switch (name.toLowerCase()) {
    case 'petrol':
    case 'gasoline':
      return <Fuel {...iconProps} />;
    case 'diesel':
      return <Flame {...iconProps} />;
    case 'electric':
      return <Zap {...iconProps} />;
    case 'hybrid':
      return <BatteryCharging {...iconProps} />;
    case 'plug-in hybrid':
      return <Plug {...iconProps} />;
    default:
      return <Fuel {...iconProps} />;
  }
};

export default function AdminEngineTypes() {
  const { engineTypes, addEngineType, updateEngineType, deleteEngineType, vehicles } = useAdmin();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingType, setEditingType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: 'fuel',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      icon: 'fuel',
    });
    setEditingType(null);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error('Please enter an engine type name');
      return;
    }

    if (editingType) {
      updateEngineType(editingType, formData);
      toast.success('Engine type updated successfully');
    } else {
      addEngineType(formData);
      toast.success('Engine type added successfully');
    }
    
    setShowAddDialog(false);
    resetForm();
  };

  const handleEdit = (engineType: typeof engineTypes[0]) => {
    setFormData({
      name: engineType.name,
      description: engineType.description,
      icon: engineType.icon,
    });
    setEditingType(engineType.id);
    setShowAddDialog(true);
  };

  const handleDelete = (id: string) => {
    const vehicleCount = vehicles.filter(v => v.engine_type_id === id).length;
    if (vehicleCount > 0) {
      toast.error(`Cannot delete engine type with ${vehicleCount} associated vehicles`);
      return;
    }
    deleteEngineType(id);
    toast.success('Engine type deleted successfully');
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Engine Types</h1>
          <p className="text-muted-foreground">
            Manage vehicle engine/fuel types on the platform.
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={(open) => {
          setShowAddDialog(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Engine Type
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingType ? 'Edit Engine Type' : 'Add New Engine Type'}</DialogTitle>
              <DialogDescription>
                {editingType ? 'Update the engine type details.' : 'Add a new vehicle engine type.'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Electric"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of this engine type..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Preview</Label>
                <div className="p-4 bg-secondary/50 rounded-lg flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    {getEngineIcon(formData.name || 'Petrol', 32)}
                  </div>
                  <div>
                    <p className="font-medium">{formData.name || 'Engine Type'}</p>
                    <p className="text-sm text-muted-foreground">Auto-assigned icon</p>
                  </div>
                </div>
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
                {editingType ? 'Update' : 'Add Engine Type'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Engine Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {engineTypes.map((engineType) => {
          const vehicleCount = vehicles.filter(v => v.engine_type_id === engineType.id).length;
          
          return (
            <div key={engineType.id} className="dashboard-card group text-center">
              <div className="p-4 rounded-xl bg-primary/10 text-primary inline-flex mb-4">
                {getEngineIcon(engineType.name, 40)}
              </div>
              
              <h3 className="font-semibold text-lg mb-1">{engineType.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {engineType.description}
              </p>
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <Badge variant="secondary">{vehicleCount} vehicles</Badge>
              </div>
              
              <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(engineType)}>
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(engineType.id)}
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
