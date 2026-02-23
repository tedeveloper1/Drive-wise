"use client";
import { useState } from 'react';
import { useAdmin } from '@/contexts/AdminContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Globe,
  ExternalLink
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

export default function AdminBrands() {
  const { brands, addBrand, updateBrand, deleteBrand, vehicleModels } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingBrand, setEditingBrand] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    brand_name: '',
    brand_logo: '',
    brand_description: '',
    country: '',
    website: '',
  });

  const filteredBrands = brands.filter(brand =>
    brand.brand_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    brand.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetForm = () => {
    setFormData({
      brand_name: '',
      brand_logo: '',
      brand_description: '',
      country: '',
      website: '',
    });
    setEditingBrand(null);
  };

  const handleSubmit = () => {
    if (!formData.brand_name || !formData.country) {
      toast.error('Please fill in required fields');
      return;
    }

    if (editingBrand) {
      updateBrand(editingBrand, formData);
      toast.success('Brand updated successfully');
    } else {
      addBrand(formData);
      toast.success('Brand added successfully');
    }
    
    setShowAddDialog(false);
    resetForm();
  };

  const handleEdit = (brand: typeof brands[0]) => {
    setFormData({
      brand_name: brand.brand_name,
      brand_logo: brand.brand_logo,
      brand_description: brand.brand_description,
      country: brand.country,
      website: brand.website,
    });
    setEditingBrand(brand.id);
    setShowAddDialog(true);
  };

  const handleDelete = (id: string) => {
    const modelsCount = vehicleModels.filter(m => m.brand_id === id).length;
    if (modelsCount > 0) {
      toast.error(`Cannot delete brand with ${modelsCount} associated models`);
      return;
    }
    deleteBrand(id);
    toast.success('Brand deleted successfully');
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Manage Brands</h1>
          <p className="text-muted-foreground">
            Add and manage vehicle brands on the platform.
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={(open) => {
          setShowAddDialog(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Brand
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingBrand ? 'Edit Brand' : 'Add New Brand'}</DialogTitle>
              <DialogDescription>
                {editingBrand ? 'Update the brand information below.' : 'Fill in the details to add a new brand.'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="brand_name">Brand Name *</Label>
                <Input
                  id="brand_name"
                  value={formData.brand_name}
                  onChange={(e) => setFormData({ ...formData, brand_name: e.target.value })}
                  placeholder="e.g., BMW"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country *</Label>
                <Input
                  id="country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="e.g., Germany"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand_logo">Logo URL</Label>
                <Input
                  id="brand_logo"
                  value={formData.brand_logo}
                  onChange={(e) => setFormData({ ...formData, brand_logo: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://www.brand.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand_description">Description</Label>
                <Textarea
                  id="brand_description"
                  value={formData.brand_description}
                  onChange={(e) => setFormData({ ...formData, brand_description: e.target.value })}
                  placeholder="Brief description of the brand..."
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
                {editingBrand ? 'Update Brand' : 'Add Brand'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search brands..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 max-w-md"
        />
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBrands.map((brand) => {
          const modelsCount = vehicleModels.filter(m => m.brand_id === brand.id).length;
          
          return (
            <div key={brand.id} className="dashboard-card group">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center overflow-hidden">
                  {brand.brand_logo ? (
                    <img 
                      src={brand.brand_logo} 
                      alt={brand.brand_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-muted-foreground">
                      {brand.brand_name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg">{brand.brand_name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Globe className="w-4 h-4" />
                    <span>{brand.country}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mt-4 line-clamp-2">
                {brand.brand_description || 'No description available'}
              </p>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <Badge variant="secondary">{modelsCount} models</Badge>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {brand.website && (
                    <Button variant="ghost" size="icon" asChild>
                      <a href={brand.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(brand)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(brand.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredBrands.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No brands found matching your search.</p>
        </div>
      )}
    </div>
  );
}
