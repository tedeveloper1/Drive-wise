"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Crown, 
  Check, 
  Zap, 
  Star,
  ArrowRight,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAdmin, ExtendedPricingPlan } from '@/contexts/AdminContext';
import { useVehicles } from '@/contexts/VehicleContext';
import { toast } from 'sonner';

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reason?: 'limit_reached' | 'feature_locked' | 'general';
  featureName?: string;
}

export function UpgradeModal({ 
  open, 
  onOpenChange, 
  reason = 'general',
  featureName 
}: UpgradeModalProps) {
  const router = useRouter();
  const { pricingPlans, users, updateUserPlan } = useAdmin();
  const { currentUser } = useVehicles();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const adminUser = users.find(u => u.id === currentUser?.id);
  const currentPlan = pricingPlans.find(p => p.id === adminUser?.plan_id);
  const upgradePlans = pricingPlans.filter(p => 
    p.is_active && 
    p.id !== currentPlan?.id && 
    (p.vehicle_limit === -1 || (currentPlan && p.vehicle_limit > currentPlan.vehicle_limit))
  );

  const getTitle = () => {
    switch (reason) {
      case 'limit_reached':
        return 'Listing Limit Reached';
      case 'feature_locked':
        return `Unlock ${featureName || 'Premium Features'}`;
      default:
        return 'Upgrade Your Plan';
    }
  };

  const getDescription = () => {
    switch (reason) {
      case 'limit_reached':
        return "You've reached your current plan's listing limit. Upgrade to add more vehicles.";
      case 'feature_locked':
        return `${featureName || 'This feature'} is available on higher plans. Upgrade to unlock it.`;
      default:
        return 'Get more features and listings by upgrading your plan.';
    }
  };

  const getPlanIcon = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'standard': return Star;
      case 'premium': return Crown;
      default: return Zap;
    }
  };

  const handleUpgrade = async (plan: ExtendedPricingPlan) => {
    if (!currentUser) return;
    
    setIsProcessing(true);
    setSelectedPlan(plan.id);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update user plan
    updateUserPlan(currentUser.id, plan.id);
    
    setIsProcessing(false);
    toast.success(`Successfully upgraded to ${plan.name} plan!`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            {getTitle()}
          </DialogTitle>
          <DialogDescription>
            {getDescription()}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 mt-4">
          {/* Current Plan */}
          {currentPlan && (
            <div className="p-4 rounded-lg bg-secondary/50 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Plan</p>
                  <p className="font-semibold">{currentPlan.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">
                    {currentPlan.vehicle_limit === -1 ? 'Unlimited' : `${currentPlan.vehicle_limit} listings`}
                  </p>
                  <p className="font-semibold">${currentPlan.price}/mo</p>
                </div>
              </div>
            </div>
          )}
          
          {/* Upgrade Options */}
          <div className="space-y-3">
            {upgradePlans.map((plan) => {
              const PlanIcon = getPlanIcon(plan.name);
              const isPremium = plan.name.toLowerCase() === 'premium';
              
              return (
                <div 
                  key={plan.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedPlan === plan.id && isProcessing
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => !isProcessing && handleUpgrade(plan)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isPremium 
                          ? 'bg-gradient-to-br from-amber-500 to-orange-600' 
                          : 'bg-primary'
                      }`}>
                        <PlanIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          {plan.name}
                          {isPremium && (
                            <span className="text-xs bg-gradient-to-r from-amber-500 to-orange-600 text-white px-2 py-0.5 rounded-full">
                              Best Value
                            </span>
                          )}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {plan.vehicle_limit === -1 ? 'Unlimited listings' : `Up to ${plan.vehicle_limit} listings`}
                        </p>
                        <ul className="mt-2 space-y-1">
                          {plan.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className="text-xs text-muted-foreground flex items-center gap-1">
                              <Check className="w-3 h-3 text-success" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-2xl font-bold">${plan.price}</p>
                      <p className="text-xs text-muted-foreground">/month</p>
                    </div>
                  </div>
                  
                  <Button 
                    className={`w-full mt-4 ${isPremium ? 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700' : ''}`}
                    disabled={isProcessing && selectedPlan !== plan.id}
                  >
                    {isProcessing && selectedPlan === plan.id ? (
                      <>Processing...</>
                    ) : (
                      <>
                        Upgrade to {plan.name}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              );
            })}
          </div>
          
          <div className="text-center">
            <Button variant="ghost" size="sm" onClick={() => router.push('/pricing')}>
              Compare all plans
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
