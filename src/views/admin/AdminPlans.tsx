"use client";
import { useState } from 'react';
import { useAdmin } from '@/contexts/AdminContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { 
  Plus, 
  Edit2, 
  Trash2,
  Check,
  Infinity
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

export default function AdminPlans() {
  const { pricingPlans, addPricingPlan, updatePricingPlan, deletePricingPlan, users } = useAdmin();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingPlan, setEditingPlan] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    vehicle_limit: 3,
    features: [''],
    is_active: true,
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      vehicle_limit: 3,
      features: [''],
      is_active: true,
    });
    setEditingPlan(null);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error('Please enter a plan name');
      return;
    }

    const planData = {
      ...formData,
      features: formData.features.filter(f => f.trim() !== ''),
    };

    if (editingPlan) {
      updatePricingPlan(editingPlan, planData);
      toast.success('Plan updated successfully');
    } else {
      addPricingPlan(planData);
      toast.success('Plan added successfully');
    }
    
    setShowAddDialog(false);
    resetForm();
  };

  const handleEdit = (plan: typeof pricingPlans[0]) => {
    setFormData({
      name: plan.name,
      description: plan.description,
      price: plan.price,
      vehicle_limit: plan.vehicle_limit,
      features: [...plan.features, ''],
      is_active: plan.is_active,
    });
    setEditingPlan(plan.id);
    setShowAddDialog(true);
  };

  const handleDelete = (id: string) => {
    const usersOnPlan = users.filter(u => u.plan_id === id).length;
    if (usersOnPlan > 0) {
      toast.error(`Cannot delete plan with ${usersOnPlan} active subscribers`);
      return;
    }
    deletePricingPlan(id);
    toast.success('Plan deleted successfully');
  };

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ''] });
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Pricing Plans</h1>
          <p className="text-muted-foreground">
            Manage subscription plans and vehicle limits for users.
          </p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={(open) => {
          setShowAddDialog(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPlan ? 'Edit Plan' : 'Add New Plan'}</DialogTitle>
              <DialogDescription>
                {editingPlan ? 'Update the pricing plan details.' : 'Create a new pricing plan for users.'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Plan Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Premium"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the plan..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price ($/month)</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle_limit">Vehicle Limit (-1 = Unlimited)</Label>
                  <Input
                    id="vehicle_limit"
                    type="number"
                    min="-1"
                    value={formData.vehicle_limit}
                    onChange={(e) => setFormData({ ...formData, vehicle_limit: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Features</Label>
                <div className="space-y-2">
                  {formData.features.map((feature, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        placeholder="e.g., Priority support"
                      />
                      <Button 
                        type="button"
                        variant="outline" 
                        size="icon"
                        onClick={() => removeFeature(index)}
                        disabled={formData.features.length === 1}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Feature
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                <div>
                  <Label htmlFor="is_active">Active</Label>
                  <p className="text-xs text-muted-foreground">Make this plan available for new subscriptions</p>
                </div>
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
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
                {editingPlan ? 'Update Plan' : 'Add Plan'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pricingPlans.map((plan) => {
          const subscriberCount = users.filter(u => u.plan_id === plan.id).length;
          const isPremium = plan.vehicle_limit === -1;
          
          return (
            <div 
              key={plan.id} 
              className={`dashboard-card relative overflow-hidden ${isPremium ? 'border-2 border-primary' : ''}`}
            >
              {isPremium && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                  POPULAR
                </div>
              )}
              
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display font-bold text-xl">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>
                <Badge variant={plan.is_active ? 'available' : 'secondary'}>
                  {plan.is_active ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              
              <div className="mb-6">
                <span className="text-4xl font-display font-bold">${plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              
              <div className="flex items-center gap-2 mb-4 p-3 bg-secondary/50 rounded-lg">
                {plan.vehicle_limit === -1 ? (
                  <Infinity className="w-5 h-5 text-primary" />
                ) : (
                  <span className="font-bold text-lg">{plan.vehicle_limit}</span>
                )}
                <span className="text-sm text-muted-foreground">
                  {plan.vehicle_limit === -1 ? 'Unlimited vehicles' : `vehicle${plan.vehicle_limit > 1 ? 's' : ''} allowed`}
                </span>
              </div>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Badge variant="outline">{subscriberCount} subscribers</Badge>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(plan)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(plan.id)}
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
