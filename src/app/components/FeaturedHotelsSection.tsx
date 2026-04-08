import { Link } from "react-router";
import imgImageHotel from "figma:asset/24b94370ae50cf05c8eda404c2045b52c5b68320.png";
import imgImageHotel1 from "figma:asset/126d7e43c8c296ca95f6cc5a2e933adaced67080.png";
import imgImageHotel2 from "figma:asset/2192c11a429594d69f4c28f4fc3ed22cdc4449b5.png";
import {
  MapPin,
  Star,
  Clock,
  Check,
  TrendingDown,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface Hotel {
  id: number;
  name: string;
  location: string;
  image: string;
  rating: number;
  reviews: number;
  otaPrice: number;
  directPrice: number;
  savings: number;
  urgencyMessage?: string;
  urgencyType?: "limited" | "popular" | "flexible";
  badge?: string;
}

interface HotelCardProps {
  hotel: Hotel;
  index: number;
}

function HotelCard({ hotel, index }: HotelCardProps) {
  const fullStars = Math.floor(hotel.rating);

  // Determine urgency styling
  const getUrgencyStyle = () => {
    switch (hotel.urgencyType) {
      case "limited":
        return {
          icon: <Clock className="w-4 h-4" />,
          bgColor: "bg-[#fef2f2]",
          textColor: "text-[#ef4444]",
          iconColor: "text-[#ef4444]",
        };
      case "popular":
        return {
          icon: <TrendingDown className="w-4 h-4" />,
          bgColor: "bg-[#eff6ff]",
          textColor: "text-[#3b82f6]",
          iconColor: "text-[#3b82f6]",
        };
      case "flexible":
        return {
          icon: <Check className="w-4 h-4" />,
          bgColor: "bg-[#d1fae5]",
          textColor: "text-[#059669]",
          iconColor: "text-[#059669]",
        };
      default:
        return null;
    }
  };

  const urgencyStyle = getUrgencyStyle();

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden border border-[#e5e7eb] hover:border-[#1abc9c] hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 relative"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Savings Badge */}
        {hotel.badge && (
          <div className="absolute top-4 right-4 bg-[#10b981] text-white px-4 py-2 rounded-xl shadow-lg font-['Inter:Bold',sans-serif] text-[14px] flex items-center gap-1.5 animate-in slide-in-from-top-2 duration-500 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            {hotel.badge}
          </div>
        )}

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="text-white font-['Inter:SemiBold',sans-serif] text-[15px] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            Click to view details
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Hotel Name & Location */}
        <div className="mb-4">
          <h3 className="font-['Poppins:SemiBold',sans-serif] text-[20px] leading-[28px] text-[#3b3b3b] mb-2 group-hover:text-[#1abc9c] transition-colors duration-300">
            {hotel.name}
          </h3>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#8c8c8c] flex-shrink-0" />
            <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#6b7280]">
              {hotel.location}
            </span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-5">
          <div className="flex items-center gap-0.5">
            {[...Array(fullStars)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-[#FFA500] text-[#FFA500] transition-all duration-300 group-hover:scale-110"
                style={{ transitionDelay: `${i * 50}ms` }}
              />
            ))}
            {[...Array(5 - fullStars)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-[#E5E7EB]" />
            ))}
          </div>
          <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#6b7280]">
            ({hotel.reviews} reviews)
          </span>
        </div>

        {/* Pricing Section */}
        <div className="bg-gradient-to-br from-[#fafafa] to-[#f3f4f6] rounded-xl p-5 mb-4 border border-[#eaeaea] group-hover:border-[#1abc9c]/30 transition-colors duration-300">
          {/* OTA Price */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="font-['Inter:Medium',sans-serif] text-[12px] text-[#8c8c8c] uppercase tracking-wide">
                OTA Price
              </span>
              <div className="w-1 h-1 bg-[#8c8c8c] rounded-full" />
              <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#6b7280] line-through">
                ${hotel.otaPrice}
              </span>
            </div>
          </div>

          {/* Direct Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-['Inter:SemiBold',sans-serif] text-[12px] text-[#1abc9c] uppercase tracking-wide block mb-1">
                Direct Price
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-['Poppins:Bold',sans-serif] text-[36px] leading-none text-[#1abc9c] group-hover:scale-110 transition-transform inline-block">
                  ${hotel.directPrice}
                </span>
                <span className="font-['Inter:Regular',sans-serif] text-[15px] text-[#6b7280]">
                  /night
                </span>
              </div>
            </div>

            {/* Savings Indicator */}
            <div className="text-right">
              <div className="bg-[#10b981]/10 text-[#10b981] px-3 py-1.5 rounded-lg inline-flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" />
                <span className="font-['Inter:Bold',sans-serif] text-[13px]">
                  ${hotel.savings} off
                </span>
              </div>
              <div className="font-['Inter:Regular',sans-serif] text-[11px] text-[#8c8c8c] mt-1">
                vs booking sites
              </div>
            </div>
          </div>
        </div>

        {/* Urgency Message */}
        {hotel.urgencyMessage && urgencyStyle && (
          <div
            className={`${urgencyStyle.bgColor} rounded-lg px-3 py-2.5 mb-5 flex items-center gap-2 animate-pulse-slow`}
          >
            <span className={urgencyStyle.iconColor}>{urgencyStyle.icon}</span>
            <span
              className={`font-['Inter:Medium',sans-serif] text-[13px] ${urgencyStyle.textColor}`}
            >
              {hotel.urgencyMessage}
            </span>
          </div>
        )}

        {/* CTA Button */}
        <Link
          to={`/hotel/${hotel.id}`}
          className="w-full bg-[#1abc9c] text-white py-3.5 rounded-xl hover:bg-[#16a085] transition-all duration-300 font-['Inter:Bold',sans-serif] text-[15px] flex items-center justify-center gap-2 group/btn shadow-md hover:shadow-xl relative overflow-hidden"
        >
          <span className="relative z-10">View Rooms & Availability</span>
          <ChevronRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform" />

          {/* Button shimmer effect */}
          <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </Link>
      </div>

      {/* Top right corner decoration */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#1abc9c]/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}

export function FeaturedHotelsSection() {
  const hotels: Hotel[] = [
    {
      id: 1,
      name: "Grand Palace Hotel",
      location: "Istanbul",
      image: imgImageHotel,
      rating: 4.8,
      reviews: 324,
      otaPrice: 145,
      directPrice: 118,
      savings: 27,
      urgencyMessage: "Only 2 rooms left at this price",
      urgencyType: "limited",
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "Mediterranean Resort",
      location: "Antalya",
      image: imgImageHotel1,
      rating: 4.7,
      reviews: 218,
      otaPrice: 189,
      directPrice: 156,
      savings: 33,
      urgencyMessage: "Free cancellation until 48h before",
      urgencyType: "flexible",
      badge: "Top Rated",
    },
    {
      id: 3,
      name: "Cave Hotel Cappadocia",
      location: "Göreme",
      image: imgImageHotel2,
      rating: 4.9,
      reviews: 412,
      otaPrice: 98,
      directPrice: 82,
      savings: 16,
      urgencyMessage: "Booked 12 times in the last 24 hours",
      urgencyType: "popular",
    },
  ];

  return (
    <section
      id="featured-hotels"
      className="bg-gradient-to-b from-[#fafafa] to-white py-12 md:py-24 relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1abc9c]/5 rounded-full blur-3xl" />

      <div className="max-w-[1840px] mx-auto px-4 md:px-10 relative">
        {/* Header */}
        <div className="text-center mb-10 md:mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-block mb-3 md:mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#1abc9c]/10 text-[#1abc9c] rounded-full font-['Inter:SemiBold',sans-serif] text-[12px] md:text-[14px] tracking-wide uppercase">
              <Star className="w-3 h-3 md:w-4 md:h-4 fill-[#1abc9c]" />
              Featured Hotels
            </span>
          </div>

          <h2 className="font-['Poppins:Bold',sans-serif] text-[32px] md:text-[56px] leading-[40px] md:leading-[68px] text-[#3b3b3b] mb-4 md:mb-6 px-4">
            Turkey's Best-Kept Secrets
          </h2>

          <p className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[22px] leading-[26px] md:leading-[34px] text-[#6b7280] max-w-[680px] mx-auto px-4">
            Personally selected hotels combining authentic charm with modern
            comfort
          </p>
        </div>

        {/* Hotels Grid - Mobile: 1 col, Desktop: 3 cols */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-16">
          {hotels.map((hotel, index) => (
            <HotelCard key={hotel.id} hotel={hotel} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center animate-in fade-in duration-700 delay-300">
          <Link
            to="/listing"
            className="inline-flex items-center gap-3 bg-white border-2 border-[#1abc9c] text-[#1abc9c] px-6 md:px-8 py-3 md:py-4 rounded-xl hover:bg-[#1abc9c] hover:text-white transition-all hover:shadow-xl font-['Inter:SemiBold',sans-serif] text-[15px] md:text-[16px] group"
          >
            Explore All Hotels
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedHotelsSection;
