"use client";
import Link from 'next/link';
import { AlertTriangle, Crown, Zap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useAdmin } from '@/contexts/AdminContext';
import { useVehicles } from '@/contexts/VehicleContext';

interface PlanLimitBannerProps {
  showUpgrade?: boolean;
}

export function PlanLimitBanner({ showUpgrade = true }: PlanLimitBannerProps) {
  const { pricingPlans, users, canUserAddVehicle, getVehicleCountByUser, getUserVehicleLimit } = useAdmin();
  const { currentUser } = useVehicles();
  
  if (!currentUser) return null;
  
  // Find user in admin context to get plan
  const adminUser = users.find(u => u.id === currentUser.id);
  const userPlan = pricingPlans.find(p => p.id === adminUser?.plan_id);
  
  if (!userPlan) return null;
  
  const vehicleCount = getVehicleCountByUser(currentUser.id);
  const vehicleLimit = getUserVehicleLimit(currentUser.id);
  const canAdd = canUserAddVehicle(currentUser.id);
  const isUnlimited = vehicleLimit === -1;
  const usagePercent = isUnlimited ? 0 : (vehicleCount / vehicleLimit) * 100;
  const isNearLimit = usagePercent >= 80;
  const isAtLimit = usagePercent >= 100;

  // Don't show for unlimited plans unless they want to see usage
  if (isUnlimited && !showUpgrade) return null;

  return (
    <div className={`rounded-xl p-4 border ${
      isAtLimit 
        ? 'bg-destructive/10 border-destructive/30' 
        : isNearLimit 
          ? 'bg-warning/10 border-warning/30'
          : 'bg-secondary border-border'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {isAtLimit ? (
              <AlertTriangle className="w-5 h-5 text-destructive" />
            ) : (
              <Zap className="w-5 h-5 text-primary" />
            )}
            <span className="font-semibold">
              {userPlan.name} Plan
            </span>
            <Badge variant="secondary" className="text-xs">
              {isUnlimited ? 'Unlimited' : `${vehicleCount}/${vehicleLimit} listings`}
            </Badge>
          </div>
          
          {!isUnlimited && (
            <>
              <Progress 
                value={usagePercent} 
                className="h-2 mb-2"
              />
              <p className="text-sm text-muted-foreground">
                {isAtLimit 
                  ? "You've reached your listing limit. Upgrade to add more vehicles."
                  : isNearLimit
                    ? `You're approaching your limit. ${vehicleLimit - vehicleCount} listings remaining.`
                    : `${vehicleLimit - vehicleCount} listings remaining on your current plan.`
                }
              </p>
            </>
          )}
        </div>
        
        {showUpgrade && !isUnlimited && (
          <Button asChild className="shrink-0">
            <Link href="/pricing" className="gap-2">
              <Crown className="w-4 h-4" />
              Upgrade Plan
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
