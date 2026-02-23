"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowRight, 
  Check, 
  Car, 
  Shield, 
  TrendingUp, 
  Clock,
  Star,
  Users,
  Zap,
  Crown,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAdmin } from '@/contexts/AdminContext';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Maximum Exposure',
    description: 'Reach thousands of potential buyers actively searching for vehicles'
  },
  {
    icon: Shield,
    title: 'Secure Transactions',
    description: 'Protected payments and verified buyer/seller profiles'
  },
  {
    icon: Clock,
    title: 'Quick Listings',
    description: 'List your car in under 5 minutes with our streamlined process'
  },
  {
    icon: Users,
    title: 'Verified Buyers',
    description: 'Connect with serious, pre-qualified buyers'
  }
];

const stats = [
  { value: '50K+', label: 'Cars Listed' },
  { value: '95%', label: 'Seller Satisfaction' },
  { value: '15 Days', label: 'Avg. Time to Sell' },
  { value: '$2.5M+', label: 'Monthly Transactions' }
];

export default function SellYourCar() {
  const router = useRouter();
  const { pricingPlans } = useAdmin();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const activePlans = pricingPlans.filter(p => p.is_active);

  const getPlanIcon = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'freemium': return Zap;
      case 'standard': return Star;
      case 'premium': return Crown;
      default: return Sparkles;
    }
  };

  const getPlanColor = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'freemium': return 'from-emerald-500 to-teal-600';
      case 'standard': return 'from-blue-500 to-indigo-600';
      case 'premium': return 'from-amber-500 to-orange-600';
      default: return 'from-primary to-primary/80';
    }
  };

  const handleStartListing = (planId?: string) => {
    // In real app, would handle plan selection/payment first
    router.push('/dashboard/add-vehicle');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920')] bg-cover bg-center opacity-10" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20">
              <Sparkles className="w-3 h-3 mr-1" />
              Trusted by 50,000+ Sellers
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Sell Your Car <span className="text-gradient-accent">Faster</span> & for{' '}
              <span className="text-gradient">More</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied sellers who've found the perfect buyer through AutoVault. 
              List your car today and reach verified buyers instantly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="btn-glow gap-2 text-lg px-8"
                onClick={() => handleStartListing()}
              >
                Start Selling Now
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <Link href="/vehicles">Browse Listings</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary/30 border-y border-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Why Sell with AutoVault?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We've helped thousands of sellers get the best price for their vehicles
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Crown className="w-3 h-3 mr-1" />
              Choose Your Plan
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Select the plan that fits your needs. Upgrade anytime as your business grows.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {activePlans.map((plan, index) => {
              const PlanIcon = getPlanIcon(plan.name);
              const isPopular = plan.name.toLowerCase() === 'standard';
              const isPremium = plan.name.toLowerCase() === 'premium';
              
              return (
                <div 
                  key={plan.id}
                  className={`relative p-6 rounded-2xl bg-card border transition-all duration-300 ${
                    selectedPlan === plan.id 
                      ? 'border-primary ring-2 ring-primary/20 scale-[1.02]' 
                      : isPopular 
                        ? 'border-primary/50'
                        : 'border-border hover:border-primary/30'
                  }`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getPlanColor(plan.name)} flex items-center justify-center mb-4`}>
                    <PlanIcon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-display font-bold">
                      ${plan.price}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  
                  <div className="mb-6 p-3 rounded-lg bg-secondary/50">
                    <div className="text-sm font-medium text-center">
                      {plan.vehicle_limit === -1 ? (
                        <span className="text-primary">Unlimited Listings</span>
                      ) : (
                        <>
                          Up to <span className="text-primary font-bold">{plan.vehicle_limit}</span> vehicle listings
                        </>
                      )}
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-success mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${isPremium ? 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700' : ''}`}
                    variant={isPopular || isPremium ? 'default' : 'outline'}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartListing(plan.id);
                    }}
                  >
                    {plan.price === 0 ? 'Start Free' : 'Get Started'}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              List your car in three simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: 1, title: 'Create Your Listing', description: 'Add your vehicle details, photos, and set your price' },
              { step: 2, title: 'Get Verified', description: 'Our team reviews your listing to ensure quality' },
              { step: 3, title: 'Connect & Sell', description: 'Receive inquiries from verified buyers and close the deal' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-display font-bold text-primary">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to Sell Your Car?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join AutoVault today and experience the easiest way to sell your vehicle
            </p>
            <Button 
              size="lg" 
              className="btn-glow gap-2 text-lg px-8"
              onClick={() => handleStartListing()}
            >
              <Car className="w-5 h-5" />
              List Your Car Now
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
