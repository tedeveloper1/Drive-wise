import React from 'react';
import { 
  Car, 
  Truck, 
  CarFront, 
  Sun, 
  Luggage,
  Bike
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

// Body type images for hover preview
const bodyTypeImages: Record<string, string> = {
  'Sedan': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop',
  'SUV': 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=300&h=200&fit=crop',
  'Coupe': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop',
  'Hatchback': 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=200&fit=crop',
  'Convertible': 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=300&h=200&fit=crop',
  'Wagon': 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=300&h=200&fit=crop',
  'Pickup': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
  'Van': 'https://images.unsplash.com/photo-1570733577524-3a047079e80d?w=300&h=200&fit=crop',
  'Minivan': 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=300&h=200&fit=crop',
};

// Body type descriptions
const bodyTypeDescriptions: Record<string, string> = {
  'Sedan': 'Classic four-door car with a separate trunk compartment. Perfect for daily commuting and family use.',
  'SUV': 'Sport Utility Vehicle with higher ground clearance and rugged capability. Great for off-road and families.',
  'Coupe': 'Sporty two-door car with a sleek, sloping roofline. Designed for performance and style.',
  'Hatchback': 'Compact car with a rear door that swings upward. Versatile cargo space with city-friendly size.',
  'Convertible': 'Car with a retractable or removable roof. Ultimate open-air driving experience.',
  'Wagon': 'Station wagon with extended roof and large cargo area. Family-friendly with lots of space.',
  'Pickup': 'Truck with an open cargo bed. Built for hauling and heavy-duty work.',
  'Van': 'Large vehicle with spacious interior. Ideal for cargo or passenger transport.',
  'Minivan': 'Family-oriented vehicle with sliding doors. Maximum interior space and convenience.',
};

interface BodyTypeIconProps {
  type: string;
  size?: number;
  className?: string;
  showTooltip?: boolean;
}

export function getBodyTypeIcon(type: string, size: number = 24) {
  const iconProps = { size, className: "text-current" };
  
  switch (type.toLowerCase()) {
    case 'sedan':
      return <Car {...iconProps} />;
    case 'suv':
      return <Truck {...iconProps} />;
    case 'coupe':
      return <CarFront {...iconProps} />;
    case 'hatchback':
      return <Car {...iconProps} />;
    case 'convertible':
      return <Sun {...iconProps} />;
    case 'wagon':
      return <Luggage {...iconProps} />;
    case 'pickup':
      return <Truck {...iconProps} />;
    case 'van':
    case 'minivan':
      return <Truck {...iconProps} />;
    default:
      return <Car {...iconProps} />;
  }
}

export function BodyTypeIcon({ type, size = 24, className = '', showTooltip = true }: BodyTypeIconProps) {
  const icon = getBodyTypeIcon(type, size);
  const image = bodyTypeImages[type] || bodyTypeImages['Sedan'];
  const description = bodyTypeDescriptions[type] || 'A vehicle body type';

  if (!showTooltip) {
    return <span className={className}>{icon}</span>;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={`inline-flex items-center cursor-help ${className}`}>
          {icon}
        </span>
      </TooltipTrigger>
      <TooltipContent side="top" className="w-72 p-0 overflow-hidden">
        <div className="relative">
          <img 
            src={image} 
            alt={type}
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
            <h4 className="font-semibold text-sm">{type}</h4>
            <p className="text-xs text-white/80 line-clamp-2">{description}</p>
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

export function BodyTypePreviewCard({ type, selected, onClick }: { type: string; selected?: boolean; onClick?: () => void }) {
  const icon = getBodyTypeIcon(type, 32);
  const image = bodyTypeImages[type] || bodyTypeImages['Sedan'];
  const description = bodyTypeDescriptions[type] || 'A vehicle body type';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative group overflow-hidden rounded-xl border-2 transition-all duration-300 ${
        selected 
          ? 'border-primary shadow-lg shadow-primary/20 scale-105' 
          : 'border-border hover:border-primary/50 hover:shadow-md'
      }`}
    >
      <div className="aspect-video relative">
        <img 
          src={image} 
          alt={type}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Icon Badge */}
        <div className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
          selected ? 'bg-primary text-primary-foreground' : 'bg-white/20 text-white backdrop-blur-sm'
        }`}>
          {icon}
        </div>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-left">
          <h4 className="font-semibold text-lg">{type}</h4>
          <p className="text-xs text-white/70 line-clamp-1">{description}</p>
        </div>
        
        {/* Selection indicator */}
        {selected && (
          <div className="absolute top-3 left-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
    </button>
  );
}

export default BodyTypeIcon;
