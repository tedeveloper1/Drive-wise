"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Check, 
  X,
  Zap,
  Star,
  Crown,
  Sparkles,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAdmin } from '@/contexts/AdminContext';

// Comprehensive feature comparison
const featureComparison = [
  { 
    category: 'Listings',
    features: [
      { name: 'Vehicle Listings', freemium: '3', standard: '7', premium: 'Unlimited', tooltip: 'Number of active vehicle listings' },
      { name: 'Listing Duration', freemium: '30 days', standard: '60 days', premium: 'Unlimited', tooltip: 'How long listings stay active' },
      { name: 'Photo Uploads', freemium: '5 per listing', standard: '15 per listing', premium: 'Unlimited', tooltip: 'Number of photos per listing' },
      { name: 'Video Tours', freemium: false, standard: true, premium: true, tooltip: 'Add video tours to your listings' },
    ]
  },
  { 
    category: 'Visibility',
    features: [
      { name: 'Search Ranking', freemium: 'Standard', standard: 'Boosted', premium: 'Top Priority', tooltip: 'Your listing position in search results' },
      { name: 'Featured Badge', freemium: false, standard: true, premium: true, tooltip: 'Stand out with a featured badge' },
      { name: 'Homepage Spotlight', freemium: false, standard: false, premium: true, tooltip: 'Get featured on the homepage' },
      { name: 'Social Sharing', freemium: false, standard: true, premium: true, tooltip: 'Share listings on social media' },
    ]
  },
  { 
    category: 'Analytics',
    features: [
      { name: 'View Statistics', freemium: 'Basic', standard: 'Advanced', premium: 'Premium', tooltip: 'Track how many people view your listings' },
      { name: 'Inquiry Analytics', freemium: false, standard: true, premium: true, tooltip: 'Detailed inquiry tracking' },
      { name: 'Market Insights', freemium: false, standard: false, premium: true, tooltip: 'Access market trends and pricing data' },
      { name: 'Performance Reports', freemium: false, standard: 'Weekly', premium: 'Real-time', tooltip: 'Listing performance reports' },
    ]
  },
  { 
    category: 'Support',
    features: [
      { name: 'Customer Support', freemium: 'Email', standard: 'Priority Email', premium: '24/7 Dedicated', tooltip: 'Level of customer support' },
      { name: 'Listing Assistance', freemium: false, standard: true, premium: true, tooltip: 'Help creating optimal listings' },
      { name: 'Pricing Advisor', freemium: false, standard: true, premium: true, tooltip: 'Get pricing recommendations' },
      { name: 'Account Manager', freemium: false, standard: false, premium: true, tooltip: 'Dedicated account manager' },
    ]
  },
  { 
    category: 'Advanced',
    features: [
      { name: 'API Access', freemium: false, standard: false, premium: true, tooltip: 'Integrate with your systems' },
      { name: 'Custom Branding', freemium: false, standard: false, premium: true, tooltip: 'Add your branding to listings' },
      { name: 'Bulk Upload', freemium: false, standard: true, premium: true, tooltip: 'Upload multiple vehicles at once' },
      { name: 'White-label Options', freemium: false, standard: false, premium: true, tooltip: 'White-label solutions for dealers' },
    ]
  },
];

const faqs = [
  {
    question: 'Can I upgrade my plan anytime?',
    answer: 'Yes! You can upgrade your plan at any time. Your new features will be available immediately, and we\'ll prorate your billing.'
  },
  {
    question: 'What happens when I reach my listing limit?',
    answer: 'When you reach your listing limit, you\'ll need to either remove an existing listing or upgrade to a higher plan to add more vehicles.'
  },
  {
    question: 'Is there a contract or commitment?',
    answer: 'No contracts! All plans are month-to-month. You can cancel or change your plan at any time.'
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied, contact us for a full refund.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.'
  }
];

export default function Pricing() {
  const router = useRouter();
  const { pricingPlans } = useAdmin();
  const [isAnnual, setIsAnnual] = useState(false);
  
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

  const getPrice = (price: number) => {
    if (price === 0) return 0;
    return isAnnual ? Math.floor(price * 10) : price; // 2 months free for annual
  };

  const renderFeatureValue = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-success" />
      ) : (
        <X className="w-5 h-5 text-muted-foreground/50" />
      );
    }
    return <span className="text-sm font-medium">{value}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Simple Pricing
            </Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Choose the Right Plan for You
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you're selling one car or running a dealership, we have a plan that fits your needs.
            </p>
            
            {/* Annual Toggle */}
            <div className="flex items-center justify-center gap-3">
              <Label htmlFor="billing-toggle" className={!isAnnual ? 'font-semibold' : 'text-muted-foreground'}>
                Monthly
              </Label>
              <Switch
                id="billing-toggle"
                checked={isAnnual}
                onCheckedChange={setIsAnnual}
              />
              <Label htmlFor="billing-toggle" className={isAnnual ? 'font-semibold' : 'text-muted-foreground'}>
                Annual
                <Badge variant="secondary" className="ml-2 bg-success/10 text-success border-success/20">
                  Save 17%
                </Badge>
              </Label>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {activePlans.map((plan) => {
              const PlanIcon = getPlanIcon(plan.name);
              const isPopular = plan.name.toLowerCase() === 'standard';
              const isPremium = plan.name.toLowerCase() === 'premium';
              
              return (
                <div 
                  key={plan.id}
                  className={`relative p-6 rounded-2xl bg-card border transition-all duration-300 ${
                    isPopular 
                      ? 'border-primary ring-2 ring-primary/20 scale-[1.02]'
                      : 'border-border hover:border-primary/30'
                  }`}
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
                      ${getPrice(plan.price)}
                    </span>
                    <span className="text-muted-foreground">
                      /{isAnnual ? 'year' : 'month'}
                    </span>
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
                    onClick={() => router.push('/dashboard/add-vehicle')}
                  >
                    {plan.price === 0 ? 'Start Free' : 'Get Started'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Compare Plans
            </h2>
            <p className="text-muted-foreground">
              See exactly what's included in each plan
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-medium">Features</th>
                  {activePlans.map((plan) => (
                    <th key={plan.id} className="text-center py-4 px-4">
                      <span className="font-semibold">{plan.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((category) => (
                  <>
                    <tr key={category.category} className="bg-secondary/50">
                      <td colSpan={4} className="py-3 px-4 font-semibold text-sm">
                        {category.category}
                      </td>
                    </tr>
                    {category.features.map((feature) => (
                      <tr key={feature.name} className="border-b border-border/50">
                        <td className="py-3 px-4 text-sm flex items-center gap-2">
                          {feature.name}
                          {feature.tooltip && (
                            <Tooltip>
                              <TooltipTrigger>
                                <HelpCircle className="w-3 h-3 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="max-w-xs">{feature.tooltip}</p>
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {renderFeatureValue(feature.freemium)}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {renderFeatureValue(feature.standard)}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {renderFeatureValue(feature.premium)}
                        </td>
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Have questions? We've got answers.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-muted-foreground text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-display font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start with our free plan and upgrade as you grow. No credit card required.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => router.push('/register')}>
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/sell">Sell Your Car</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
