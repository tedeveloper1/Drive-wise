import { Search, FileCheck, Car, Shield } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Search & Filter',
    description: 'Browse thousands of vehicles using our powerful search and filter options to find your perfect match.',
  },
  {
    icon: FileCheck,
    title: 'Compare & Decide',
    description: 'View detailed specs, photos, and pricing. Compare multiple vehicles side-by-side to make an informed decision.',
  },
  {
    icon: Shield,
    title: 'Verify & Inspect',
    description: 'Every vehicle is thoroughly inspected and verified. Access complete history reports for peace of mind.',
  },
  {
    icon: Car,
    title: 'Drive Away',
    description: 'Complete your purchase or rental seamlessly. We handle all the paperwork so you can hit the road.',
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-2">Simple Process</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Getting your dream car has never been easier. Follow these simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={step.title}
              className="relative text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              
              {/* Step Number */}
              <div className="relative inline-flex mb-6">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <step.icon className="w-10 h-10 text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </span>
              </div>
              
              <h3 className="text-xl font-display font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
