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
  Trash2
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
import { BodyTypeIcon, BodyTypePreviewCard } from '@/components/ui/body-type-icon';
import { toast } from 'sonner';

export default function AdminBodyTypes() {
  const { bodyTypes, addBodyType, updateBodyType, deleteBodyType, vehicles } = useAdmin();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingType, setEditingType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: 'car',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      icon: 'car',
    });
    setEditingType(null);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error('Please enter a body type name');
      return;
    }

    if (editingType) {
      updateBodyType(editingType, formData);
      toast.success('Body type updated successfully');
    } else {
      addBodyType(formData);
      toast.success('Body type added successfully');
    }
    
    setShowAddDialog(false);
    resetForm();
  };

  const handleEdit = (bodyType: typeof bodyTypes[0]) => {
    setFormData({
      name: bodyType.name,
      description: bodyType.description,
      icon: bodyType.icon,
    });
    setEditingType(bodyType.id);
    setShowAddDialog(true);
  };

  const handleDelete = (id: string) => {
    const vehicleCount = vehicles.filter(v => v.body_type_id === id).length;
    if (vehicleCount > 0) {
      toast.error(`Cannot delete body type with ${vehicleCount} associated vehicles`);
      return;
    }
    deleteBodyType(id);
    toast.success('Body type deleted successfully');
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Body Types</h1>
          <p className="text-muted-foreground">
            Manage vehicle body types with icons for visual identification.
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={(open) => {
          setShowAddDialog(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Body Type
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingType ? 'Edit Body Type' : 'Add New Body Type'}</DialogTitle>
              <DialogDescription>
                {editingType ? 'Update the body type details.' : 'Add a new vehicle body type.'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., SUV"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of this body type..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Preview</Label>
                <div className="p-4 bg-secondary/50 rounded-lg flex items-center gap-4">
                  <BodyTypeIcon type={formData.name || 'Sedan'} size={48} />
                  <div>
                    <p className="font-medium">{formData.name || 'Body Type'}</p>
                    <p className="text-sm text-muted-foreground">Hover preview enabled</p>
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
                {editingType ? 'Update' : 'Add Body Type'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Body Types Grid with Visual Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bodyTypes.map((bodyType) => {
          const vehicleCount = vehicles.filter(v => v.body_type_id === bodyType.id).length;
          
          return (
            <div key={bodyType.id} className="dashboard-card group">
              {/* Preview Image Section */}
              <div className="relative aspect-video rounded-lg overflow-hidden mb-4 bg-secondary">
                <BodyTypePreviewCard type={bodyType.name} />
              </div>
              
              {/* Info */}
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <BodyTypeIcon type={bodyType.name} size={24} showTooltip={false} />
                </div>
                <div>
                  <h3 className="font-semibold">{bodyType.name}</h3>
                  <p className="text-xs text-muted-foreground">{vehicleCount} vehicles</p>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {bodyType.description}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Badge variant="secondary">{vehicleCount} listed</Badge>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(bodyType)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(bodyType.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
