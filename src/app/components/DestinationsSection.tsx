import { Link } from "react-router";
const imgImageSultanahmetFatih = "/figma-assets/87fe0e3882960f57017f9db63227776eab6248b5.png";
const imgImageTaksimBeyoglu = "/figma-assets/2d09c265965430947a0286c570bc0fa5fbd6debe.png";
const imgImageKadikoyAsianSide = "/figma-assets/250023f532e568305b14dfb57c614f51c1fba582.png";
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
      description: "Historic heart with iconic landmarks",
      hotelCount: 18,
      avgPrice: 42,
      rating: 4.6,
      highlights: ["Blue Mosque", "Hagia Sophia", "Grand Bazaar"],
      badge: "Most Popular",
      distanceFromAirport: "45 min"
    },
    {
      image: imgImageTaksimBeyoglu,
      title: "Taksim & Beyoğlu",
      description: "Vibrant modern district & nightlife",
      hotelCount: 22,
      avgPrice: 48,
      rating: 4.5,
      highlights: ["Istiklal Street", "Nightlife", "Modern"],
      distanceFromAirport: "35 min"
    },
    {
      image: imgImageKadikoyAsianSide,
      title: "Kadıköy (Asian Side)",
      description: "Authentic local experience",
      hotelCount: 15,
      avgPrice: 38,
      rating: 4.7,
      highlights: ["Local Vibe", "Markets", "Cafes"],
      badge: "Best Value",
      distanceFromAirport: "40 min"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1abc9c]/3 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#1abc9c]/3 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
      
      <div className="max-w-[1840px] mx-auto px-10 relative">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Label Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1abc9c]/10 text-[#1abc9c] rounded-full font-['Inter:SemiBold',sans-serif] text-[13px] tracking-wide uppercase mb-6">
            <Compass className="w-4 h-4" />
            Popular Neighborhoods
          </div>

          <h2 className="font-['Poppins:Bold',sans-serif] text-[52px] leading-[64px] text-[#3b3b3b] mb-4">Best Areas for United Hotels in Istanbul</h2>
          
          <p className="font-['Inter:Regular',sans-serif] text-[20px] leading-[32px] text-[#6b7280] max-w-[680px] mx-auto">
            Choose the perfect neighborhood for your Istanbul adventure
          </p>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-[#1abc9c] rounded-full" />
            <div className="w-2 h-2 bg-[#1abc9c] rounded-full" />
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-[#1abc9c] rounded-full" />
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-3 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} destination={destination} index={index} />
          ))}
        </div>

        {/* Bottom Info Bar */}
        <div className="bg-gradient-to-r from-[#1abc9c]/5 via-[#1abc9c]/10 to-[#1abc9c]/5 rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
          <div className="flex items-center justify-between">
            {/* Left Side */}
            <div className="flex items-center gap-4">
              <div className="bg-[#1abc9c]/10 p-4 rounded-xl">
                <MapPin className="w-6 h-6 text-[#1abc9c]" />
              </div>
              <div>
                <div className="font-['Poppins:SemiBold',sans-serif] text-[18px] text-[#3b3b3b] mb-1">
                  Not sure which area to choose?
                </div>
                <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#6b7280]">
                  Our local team can help you find the perfect neighborhood for your needs
                </p>
              </div>
            </div>

            {/* Right Side - CTA */}
            <Link 
              to="/listing"
              className="group inline-flex items-center gap-2 border-2 border-[#1abc9c] text-[#1abc9c] px-8 py-3 rounded-xl hover:bg-[#1abc9c] hover:text-white transition-all duration-300 font-['Inter:Bold',sans-serif] text-[15px] whitespace-nowrap"
            >
              View All Hotels
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-4 gap-6 animate-in fade-in duration-700 delay-500">
          {[
            { icon: <Building2 className="w-5 h-5" />, number: "55+", label: "Hotels Across Istanbul" },
            { icon: <MapPin className="w-5 h-5" />, number: "12+", label: "Neighborhoods Covered" },
            { icon: <TrendingDown className="w-5 h-5" />, number: "$15", label: "Avg. Savings vs OTAs" },
            { icon: <Star className="w-5 h-5" />, number: "4.6", label: "Average Guest Rating" }
          ].map((stat, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 bg-[#fafafa] rounded-xl p-4 border border-[#eaeaea] hover:border-[#1abc9c] hover:bg-white transition-all duration-300 group"
            >
              <div className="bg-[#1abc9c]/10 p-2 rounded-lg text-[#1abc9c] group-hover:bg-[#1abc9c] group-hover:text-white transition-colors flex-shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="font-['Poppins:Bold',sans-serif] text-[20px] text-[#1abc9c]">
                  {stat.number}
                </div>
                <div className="font-['Inter:Regular',sans-serif] text-[12px] text-[#6b7280]">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DestinationsSection;