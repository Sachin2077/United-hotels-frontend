import { MapPin, Star } from 'lucide-react';
import { Link } from 'react-router';

interface ListingHotelCardProps {
  id: string;
  image: string;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  directPrice: number;
  otaPrice?: number;
  savings?: number;
  urgency?: string;
  amenities?: string[];
}

export function ListingHotelCard({
  id,
  image,
  name,
  location,
  rating,
  reviewCount,
  directPrice,
  otaPrice,
  savings,
  urgency,
  amenities = []
}: ListingHotelCardProps) {
  return (
    <Link 
      to={`/hotel/${id}`}
      className="block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-[#e5e7eb] hover:border-[#1abc9c]"
    >
      {/* Image Section - Compact for 2-column grid */}
      <div className="relative aspect-square md:aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {savings && (
          <div className="absolute top-2 right-2 bg-[#10B981] text-white px-2 py-1 rounded-md text-[10px] md:text-[11px] font-bold font-['Inter',sans-serif] shadow-lg">
            -${savings}
          </div>
        )}
      </div>
      
      {/* Content Section - Ultra compact for mobile 2-column */}
      <div className="p-2.5 md:p-4">
        {/* Location and Rating - Top line */}
        <div className="flex items-start justify-between gap-1 mb-1.5">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 mb-0.5">
              <MapPin className="w-3 h-3 text-[#8c8c8c] flex-shrink-0" />
              <span className="font-['Inter:Medium',sans-serif] text-[10px] md:text-[12px] text-[#8c8c8c] truncate">{location}</span>
            </div>
            <h3 className="font-['Inter:SemiBold',sans-serif] text-[12px] md:text-[14px] text-[#3b3b3b] group-hover:text-[#1abc9c] transition-colors line-clamp-2 leading-tight">
              {name}
            </h3>
          </div>
          
          {/* Rating badge - Compact */}
          <div className="flex items-center gap-0.5 bg-[#f9fafb] px-1.5 py-0.5 rounded-md flex-shrink-0">
            <Star className="w-2.5 h-2.5 md:w-3 md:h-3 fill-[#FFA500] text-[#FFA500]" />
            <span className="font-['Inter:Bold',sans-serif] text-[10px] md:text-[11px] text-[#3b3b3b]">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>
        
        {/* Review count - Subtle */}
        <div className="text-[9px] md:text-[10px] text-[#8c8c8c] mb-2 font-['Inter:Regular',sans-serif]">
          {reviewCount} reviews
        </div>
        
        {/* Price Section - Prominent */}
        <div className="pt-2 border-t border-[#e5e7eb]">
          <div className="flex items-baseline gap-1">
            <span className="font-['Poppins:Bold',sans-serif] text-[16px] md:text-[18px] text-[#3b3b3b]">
              ${directPrice}
            </span>
            <span className="font-['Inter:Regular',sans-serif] text-[10px] md:text-[11px] text-[#8c8c8c]">
              /night
            </span>
          </div>
          {otaPrice && (
            <div className="text-[9px] md:text-[10px] text-[#10B981] font-['Inter:SemiBold',sans-serif] mt-0.5">
              ${otaPrice - directPrice} less than OTAs
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}