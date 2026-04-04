import { Link } from "react-router";
import imgImageSultanahmetFatih from "figma:asset/87fe0e3882960f57017f9db63227776eab6248b5.png";
import imgImageTaksimBeyoglu from "figma:asset/2d09c265965430947a0286c570bc0fa5fbd6debe.png";
import imgImageKadikoyAsianSide from "figma:asset/250023f532e568305b14dfb57c614f51c1fba582.png";
import { MapPin, Building2, TrendingDown, ChevronRight, Navigation, Compass, Star, DollarSign } from "lucide-react";

interface Destination {
  image: string;
  title: string;
  description: string;
  hotelCount: number;
  avgPrice: number;
  rating: number;
  highlights: string[];
  badge?: string;
  distanceFromAirport?: string;
}

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

function DestinationCard({ destination, index }: DestinationCardProps) {
  return (
    <Link
      to="/listing"
      className="group relative h-[480px] rounded-2xl overflow-hidden border border-[#e5e7eb] hover:border-[#1abc9c] hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 bg-white block"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Image Container */}
      <div className="relative h-[280px] overflow-hidden">
        <img 
          src={destination.image}
          alt={destination.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {/* Badge */}
        {destination.badge && (
          <div className="absolute top-4 right-4 bg-[#1abc9c] text-white px-4 py-2 rounded-xl shadow-lg font-['Inter:Bold',sans-serif] text-[12px] flex items-center gap-1.5 backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 fill-white" />
            {destination.badge}
          </div>
        )}

        {/* Location Icon - Top Left */}
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md p-2.5 rounded-xl">
          <MapPin className="w-5 h-5 text-white" />
        </div>

        {/* Distance Badge - Bottom Right on Image */}
        {destination.distanceFromAirport && (
          <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-md text-white px-3 py-1.5 rounded-lg font-['Inter:Medium',sans-serif] text-[12px] flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5" />
            {destination.distanceFromAirport}
          </div>
        )}

        {/* Title & Description - Bottom Left on Image */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-['Poppins:Bold',sans-serif] text-[26px] leading-[32px] text-white mb-2 group-hover:text-[#1abc9c] transition-colors duration-300">
            {destination.title}
          </h3>
          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-white/90 leading-[20px]">
            {destination.description}
          </p>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-[#1abc9c]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {/* Hotel Count */}
          <div className="text-center bg-[#fafafa] rounded-xl p-3 group-hover:bg-[#1abc9c]/10 transition-colors duration-300">
            <div className="flex items-center justify-center mb-1">
              <Building2 className="w-4 h-4 text-[#1abc9c]" />
            </div>
            <div className="font-['Poppins:Bold',sans-serif] text-[18px] text-[#1abc9c]">
              {destination.hotelCount}+
            </div>
            <div className="font-['Inter:Regular',sans-serif] text-[11px] text-[#6b7280]">
              Hotels
            </div>
          </div>

          {/* Average Price */}
          <div className="text-center bg-[#fafafa] rounded-xl p-3 group-hover:bg-[#1abc9c]/10 transition-colors duration-300">
            <div className="flex items-center justify-center mb-1">
              <DollarSign className="w-4 h-4 text-[#1abc9c]" />
            </div>
            <div className="font-['Poppins:Bold',sans-serif] text-[18px] text-[#1abc9c]">
              ${destination.avgPrice}
            </div>
            <div className="font-['Inter:Regular',sans-serif] text-[11px] text-[#6b7280]">
              Avg/night
            </div>
          </div>

          {/* Rating */}
          <div className="text-center bg-[#fafafa] rounded-xl p-3 group-hover:bg-[#1abc9c]/10 transition-colors duration-300">
            <div className="flex items-center justify-center mb-1">
              <Star className="w-4 h-4 text-[#FFA500] fill-[#FFA500]" />
            </div>
            <div className="font-['Poppins:Bold',sans-serif] text-[18px] text-[#1abc9c]">
              {destination.rating}
            </div>
            <div className="font-['Inter:Regular',sans-serif] text-[11px] text-[#6b7280]">
              Rating
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="mb-5">
          <div className="flex flex-wrap gap-2">
            {destination.highlights.map((highlight, idx) => (
              <span 
                key={idx}
                className="bg-white border border-[#eaeaea] text-[#6b7280] px-3 py-1.5 rounded-lg font-['Inter:Medium',sans-serif] text-[12px] group-hover:border-[#1abc9c] group-hover:text-[#1abc9c] transition-colors duration-300"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div 
          className="w-full bg-[#1abc9c] text-white py-3 rounded-xl hover:bg-[#16a085] transition-all duration-300 font-['Inter:Bold',sans-serif] text-[14px] flex items-center justify-center gap-2 group/btn shadow-md hover:shadow-lg relative overflow-hidden"
        >
          <Compass className="w-4 h-4 relative z-10 group-hover/btn:rotate-180 transition-transform duration-500" />
          <span className="relative z-10">Explore {destination.title.split('&')[0].trim()}</span>
          <ChevronRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
          
          {/* Button shimmer */}
          <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[#1abc9c]/10 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-[#1abc9c]/10 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Link>
  );
}

export function DestinationsSection() {
  const destinations: Destination[] = [
    {
      image: imgImageSultanahmetFatih,
      title: "Sultanahmet & Fatih",
      description: "Walk to Blue Mosque, Hagia Sophia, and Topkapi Palace",
      hotelCount: 18,
      avgPrice: 95,
      rating: 4.8,
      highlights: ["Historical Center", "Museums", "Walking Distance"],
      badge: "Most Popular",
      distanceFromAirport: "25 min to IST"
    },
    {
      image: imgImageTaksimBeyoglu,
      title: "Taksim & Beyoğlu",
      description: "Modern Istanbul with nightlife, dining, and shopping",
      hotelCount: 24,
      avgPrice: 120,
      rating: 4.7,
      highlights: ["Nightlife Hub", "Restaurants", "Shopping"],
      distanceFromAirport: "30 min to IST"
    },
    {
      image: imgImageKadikoyAsianSide,
      title: "Kadıköy (Asian Side)",
      description: "Local life, cafes, and authentic Istanbul experience",
      hotelCount: 12,
      avgPrice: 85,
      rating: 4.9,
      highlights: ["Local Culture", "Cafes", "Budget Friendly"],
      badge: "Hidden Gem",
      distanceFromAirport: "40 min to IST"
    }
  ];

  return (
    <section className="bg-white py-12 md:py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-0 w-[400px] h-[400px] bg-gradient-to-br from-[#1abc9c]/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-[#1abc9c]/10 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-[1840px] mx-auto px-4 md:px-10 relative">
        {/* Header */}
        <div className="text-center mb-10 md:mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-block mb-3 md:mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#1abc9c]/10 text-[#1abc9c] rounded-full font-['Inter:SemiBold',sans-serif] text-[12px] md:text-[14px] tracking-wide uppercase">
              <Compass className="w-3 h-3 md:w-4 md:h-4" />
              Explore Neighborhoods
            </span>
          </div>
          
          <h2 className="font-['Poppins:Bold',sans-serif] text-[32px] md:text-[56px] leading-[40px] md:leading-[68px] text-[#3b3b3b] mb-4 md:mb-6 px-4">
            Where to Stay in Istanbul
          </h2>
          
          <p className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[22px] leading-[26px] md:leading-[34px] text-[#6b7280] max-w-[720px] mx-auto px-4">
            Each neighborhood offers its own character. We'll help you find the perfect match.
          </p>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-2 mt-4 md:mt-6">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-[#1abc9c] rounded-full" />
            <div className="w-2 h-2 bg-[#1abc9c] rounded-full" />
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-[#1abc9c] rounded-full" />
          </div>
        </div>

        {/* Destinations Grid - Mobile: 1 col, Tablet: 2 cols, Desktop: 3 cols */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-16">
          {destinations.map((destination, index) => (
            <DestinationCard key={destination.title} destination={destination} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center animate-in fade-in duration-700 delay-300">
          <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#6b7280] mb-6">
            Not sure which area is right for you?
          </p>
          <Link 
            to="/listing"
            className="inline-flex items-center gap-3 bg-[#1abc9c] text-white px-6 md:px-8 py-3 md:py-4 rounded-xl hover:bg-[#16a085] transition-all hover:shadow-xl font-['Inter:SemiBold',sans-serif] text-[15px] md:text-[16px] group"
          >
            View All Neighborhoods
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default DestinationsSection;