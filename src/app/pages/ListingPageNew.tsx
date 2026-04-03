import { useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { hotels } from "../data/mockData";
import {
  MapPin, Star, ChevronDown, ChevronUp, Search, SlidersHorizontal,
  Wifi, Coffee, Utensils, AirVent, X, TrendingDown, Sparkles
} from "lucide-react";

interface Hotel {
  id: string;
  name: string;
  location: string;
  district?: string;
  address?: string;
  image: string;
  rating: number;
  reviewCount: number;
  otaPrice: number;
  directPrice: number;
  savings?: number;
  urgency?: string;
  amenities: string[];
  country?: string;
  state?: string;
  city?: string;
  rooms?: any[]; // room data from mockData
}

export function ListingPageNew() {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>("Turkey");
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showFilters, setShowFilters] = useState(true);
  const [showAllHotels, setShowAllHotels] = useState(false);
  const listingGridRef = useRef<HTMLDivElement | null>(null);

  const hotelList = useMemo(() =>
    hotels.map((hotel) => {
      const parts = hotel.location ? hotel.location.split(",").map((s) => s.trim()) : [];
      const city = parts[0] || "";
      const state = parts[1] || "";
      const country = hotel.country || "Turkey";

      const directPrices = hotel.rooms.map((room) => room.directPrice);
      const otaPrices = hotel.rooms.map((room) => room.otaPrice);
      const directPrice = directPrices.length ? Math.min(...directPrices) : 0;
      const otaPrice = otaPrices.length ? Math.min(...otaPrices) : 0;

      const savings = otaPrice && directPrice ? Math.max(0, otaPrice - directPrice) : 0;

      return {
        ...hotel,
        directPrice,
        otaPrice,
        savings,
        urgency: directPrice > 0 && directPrice < 80 ? "Limited time deal" : hotel.urgency,
        country,
        state,
        city,
      };
    }),
  [hotels]);

  const countries = useMemo(
    () => [...new Set(hotelList.map((hotel) => hotel.country).filter(Boolean as any))],
    [hotelList],
  );

  const states = useMemo(
    () =>
      [...new Set(hotelList.filter((hotel) => hotel.country === selectedCountry).map((hotel) => hotel.state).filter(Boolean as any))],
    [hotelList, selectedCountry],
  );

  const cities = useMemo(
    () =>
      [...new Set(
        hotelList
          .filter((hotel) => hotel.country === selectedCountry && (!selectedState || hotel.state === selectedState))
          .map((hotel) => hotel.city)
          .filter(Boolean as any),
      )],
    [hotelList, selectedCountry, selectedState],
  );

  const filteredHotels = hotelList.filter((hotel) => {
    const matchesPrice = hotel.directPrice >= priceRange[0] && hotel.directPrice <= priceRange[1];
    const matchesStars = selectedStars.length === 0 || selectedStars.includes(hotel.rating);
    const matchesAmenities =
      selectedAmenities.length === 0 ||
      selectedAmenities.every((amenity) =>
        hotel.amenities.some((a) => a.toLowerCase().includes(amenity.toLowerCase())),
      );
    const matchesCountry = !selectedCountry || hotel.country === selectedCountry;
    const matchesState = !selectedState || hotel.state === selectedState;
    const matchesCity = !selectedCity || hotel.city === selectedCity;
    const query = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !query ||
      hotel.name?.toLowerCase().includes(query) ||
      hotel.location?.toLowerCase().includes(query) ||
      hotel.district?.toLowerCase().includes(query) ||
      hotel.address?.toLowerCase().includes(query);

    return (
      matchesPrice &&
      matchesStars &&
      matchesAmenities &&
      matchesCountry &&
      matchesState &&
      matchesCity &&
      matchesQuery
    );
  });

  const sortedHotels = [...filteredHotels].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.directPrice - b.directPrice;
      case "price-high":
        return b.directPrice - a.directPrice;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const visibleHotels = showAllHotels ? sortedHotels : sortedHotels.slice(0, 10);

  const hasActiveFilters =
    selectedStars.length > 0 ||
    selectedAmenities.length > 0 ||
    selectedCity.length > 0 ||
    selectedState.length > 0 ||
    (selectedCountry && selectedCountry !== "") ||
    priceRange[0] > 0 ||
    priceRange[1] < 200;

  const toggleStar = (star: number) => {
    setSelectedStars(prev => 
      prev.includes(star) ? prev.filter(s => s !== star) : [...prev, star]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const clearAllFilters = () => {
    setPriceRange([0, 200]);
    setSelectedStars([]);
    setSelectedAmenities([]);
    setSelectedCountry("Turkey");
    setSelectedState("");
    setSelectedCity("");
    setShowAllHotels(false);
  };

  const handleSeeAll = () => {
    setShowAllHotels(true);
    setTimeout(() => {
      listingGridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <Navigation />

      <main className="max-w-[1840px] mx-auto px-10 py-10">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-['Poppins:Bold',sans-serif] text-[40px] leading-[48px] text-[#3b3b3b] mb-2">
                Hotels in Turkey
              </h1>
              <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#8c8c8c]">
                {filteredHotels.length} properties found
              </p>
            </div>

            {/* Search Bar - Top Right */}
            <div className="w-[400px]">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8c8c8c]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by hotel, neighborhood, or city"
                  className="w-full pl-12 pr-4 py-3 border border-[#eaeaea] rounded-lg font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#1abc9c] focus:ring-2 focus:ring-[#1abc9c]/20 transition-all bg-white"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="w-[280px] flex-shrink-0 space-y-6">
            {/* Price Range Filter */}
            <div className="bg-white rounded-xl p-6 border border-[#eaeaea]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-['Inter:Bold',sans-serif] text-[13px] text-[#3b3b3b] uppercase tracking-wide">
                  Price Range
                </h3>
                <ChevronUp className="w-4 h-4 text-[#8c8c8c]" />
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] text-[14px]">$</span>
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full pl-6 pr-3 py-2 bg-[#fafafa] border border-[#e5e7eb] rounded-lg text-[14px] text-[#3b3b3b] focus:outline-none focus:border-[#1abc9c] focus:bg-white focus:ring-2 focus:ring-[#1abc9c]/10 font-['Inter:Medium',sans-serif] transition-all"
                    />
                  </div>
                </div>
                <span className="text-[#8c8c8c] text-[14px]">-</span>
                <div className="flex-1">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] text-[14px]">$</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full pl-6 pr-3 py-2 bg-[#fafafa] border border-[#e5e7eb] rounded-lg text-[14px] text-[#3b3b3b] focus:outline-none focus:border-[#1abc9c] focus:bg-white focus:ring-2 focus:ring-[#1abc9c]/10 font-['Inter:Medium',sans-serif] transition-all"
                    />
                  </div>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="200"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-[#1abc9c] h-2 cursor-pointer"
              />
            </div>

            {/* Star Rating Filter */}
            <div className="bg-white rounded-xl p-6 border border-[#eaeaea]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-['Inter:Bold',sans-serif] text-[13px] text-[#3b3b3b] uppercase tracking-wide">
                  Star Rating
                </h3>
                <ChevronUp className="w-4 h-4 text-[#8c8c8c]" />
              </div>

              <div className="space-y-3">
                {[5, 4, 3].map((star) => (
                  <label key={star} className="flex items-center gap-3 cursor-pointer group hover:bg-[#fafafa] p-2 -ml-2 rounded-lg transition-all">
                    <input
                      type="checkbox"
                      checked={selectedStars.includes(star)}
                      onChange={() => toggleStar(star)}
                      className="w-5 h-5 accent-[#1abc9c] cursor-pointer rounded border-2 border-[#1abc9c]/30 bg-white checked:bg-[#1abc9c] checked:border-[#1abc9c] focus:ring-2 focus:ring-[#1abc9c]/20 transition-all"
                    />
                    <div className="flex items-center gap-1">
                      {[...Array(star)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#FFA500] text-[#FFA500]" />
                      ))}
                    </div>
                    <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#3b3b3b] group-hover:text-[#1abc9c] transition-colors">
                      {star} Stars
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Amenities Filter */}
            <div className="bg-white rounded-xl p-6 border border-[#eaeaea]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-['Inter:Bold',sans-serif] text-[13px] text-[#3b3b3b] uppercase tracking-wide">
                  Amenities
                </h3>
                <ChevronUp className="w-4 h-4 text-[#8c8c8c]" />
              </div>

              <div className="space-y-3">
                {[
                  { value: "WiFi", label: "Free WiFi" },
                  { value: "Breakfast", label: "Breakfast" },
                  { value: "Airport", label: "Airport Shuttle" },
                  { value: "AC", label: "AC" },
                  { value: "Restaurant", label: "Restaurant" },
                  { value: "Sea View", label: "Sea View" }
                ].map((amenity) => (
                  <label key={amenity.value} className="flex items-center gap-3 cursor-pointer group hover:bg-[#fafafa] p-2 -ml-2 rounded-lg transition-all">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(amenity.value)}
                      onChange={() => toggleAmenity(amenity.value)}
                      className="w-5 h-5 accent-[#1abc9c] cursor-pointer rounded border-2 border-[#1abc9c]/30 bg-white checked:bg-[#1abc9c] checked:border-[#1abc9c] focus:ring-2 focus:ring-[#1abc9c]/20 transition-all"
                    />
                    <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#3b3b3b] group-hover:text-[#1abc9c] transition-colors">
                      {amenity.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Location Filters (Country / State / City) */}
            <div className="bg-white rounded-xl p-6 border border-[#eaeaea]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-['Inter:Bold',sans-serif] text-[13px] text-[#3b3b3b] uppercase tracking-wide">
                  Location
                </h3>
                <ChevronUp className="w-4 h-4 text-[#8c8c8c]" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="font-['Inter:Medium',sans-serif] text-[12px] text-[#6b7280] uppercase tracking-wider mb-2 inline-block">
                    Country
                  </label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => {
                      setSelectedCountry(e.target.value);
                      setSelectedState("");
                      setSelectedCity("");
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[#e5e7eb] text-[14px]"
                  >
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-['Inter:Medium',sans-serif] text-[12px] text-[#6b7280] uppercase tracking-wider mb-2 inline-block">
                    State
                  </label>
                  <select
                    value={selectedState}
                    onChange={(e) => {
                      setSelectedState(e.target.value);
                      setSelectedCity("");
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[#e5e7eb] text-[14px]"
                    disabled={!states.length}
                  >
                    <option value="">All States</option>
                    {states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-['Inter:Medium',sans-serif] text-[12px] text-[#6b7280] uppercase tracking-wider mb-2 inline-block">
                    City / Place
                  </label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e5e7eb] text-[14px]"
                    disabled={!cities.length}
                  >
                    <option value="">All Cities</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Clear All Filters Button */}
            <button
              onClick={clearAllFilters}
              disabled={!hasActiveFilters}
              className="w-full py-3 border-2 border-[#1abc9c] text-[#1abc9c] rounded-xl hover:bg-[#1abc9c] hover:text-white transition-all font-['Inter:SemiBold',sans-serif] text-[15px] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#1abc9c]"
            >
              Clear All Filters
            </button>
          </aside>

          {/* Hotel Listings */}
          <div className="flex-1">
            {/* Hotel Cards Grid - 3 Columns */}
            {sortedHotels.length === 0 ? (
              <div className="bg-white rounded-2xl p-16 text-center border border-[#eaeaea]">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-[#f3f4f6] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-[#8c8c8c]" />
                  </div>
                  <h3 className="font-['Poppins:SemiBold',sans-serif] text-[22px] text-[#3b3b3b] mb-2">
                    No hotels found
                  </h3>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#6b7280] mb-6">
                    No hotels match your current filters. Try adjusting your search criteria.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="bg-[#1abc9c] text-white px-6 py-3 rounded-xl hover:bg-[#16a085] transition-colors font-['Inter:SemiBold',sans-serif] text-[15px]"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div ref={listingGridRef} className="grid grid-cols-3 gap-6">
                  {visibleHotels.map((hotel, index) => (
                    <HotelCard key={`${hotel.id}-${index}`} hotel={hotel} />
                  ))}
                </div>

                {!showAllHotels && sortedHotels.length > 10 && (
                  <div className="mt-6 text-center">
                    <button
                      onClick={handleSeeAll}
                      className="px-8 py-3 bg-[#1abc9c] text-white rounded-xl hover:bg-[#16a085] transition-all"
                    >
                      See All ({sortedHotels.length})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Hotel Card Component
function HotelCard({ hotel }: { hotel: Hotel }) {
  const fullStars = Math.floor(hotel.rating);
  const savingsPercent = hotel.savings ? Math.round((hotel.savings / hotel.otaPrice) * 100) : 0;

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-[#eaeaea] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
      {/* Image */}
      <div className="relative h-[200px] overflow-hidden">
        <img 
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Save Badge - Top Right */}
        {hotel.urgency && (
          <div className="absolute top-3 right-3 bg-[#10b981] text-white px-3 py-1.5 rounded-lg shadow-lg font-['Inter:Bold',sans-serif] text-[12px] flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" />
            {hotel.urgency}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Hotel Name */}
        <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] leading-[24px] text-[#3b3b3b] mb-2 group-hover:text-[#1abc9c] transition-colors">
          {hotel.name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-4 h-4 text-[#8c8c8c] flex-shrink-0" />
          <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#8c8c8c]">
            {hotel.location}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${
                  i < fullStars 
                    ? 'fill-[#FFA500] text-[#FFA500]' 
                    : 'fill-[#e5e7eb] text-[#e5e7eb]'
                }`}
              />
            ))}
          </div>
          <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#8c8c8c]">
            ({hotel.reviewCount})
          </span>
        </div>

        {/* Amenities Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {hotel.amenities.map((amenity, index) => (
            <span
              key={index}
              className="px-2.5 py-1 bg-[#f9fafb] border border-[#eaeaea] text-[#6b7280] rounded-md text-[11px] font-['Inter:Medium',sans-serif] hover:border-[#1abc9c] hover:text-[#1abc9c] transition-colors"
            >
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="px-2.5 py-1 bg-[#f9fafb] border border-[#eaeaea] text-[#6b7280] rounded-md text-[11px] font-['Inter:Medium',sans-serif]">
              +{hotel.amenities.length - 3}
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-[#eaeaea] mb-4" />

        {/* Pricing Row */}
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#8c8c8c] line-through">
                ${hotel.otaPrice}
              </span>
              <span className="font-['Inter:Bold',sans-serif] text-[12px] text-[#10b981]">
                -{savingsPercent}%
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-['Poppins:Bold',sans-serif] text-[32px] leading-[32px] text-[#3b3b3b]">
                ${hotel.directPrice}
              </span>
              <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#8c8c8c]">
                /night
              </span>
            </div>
          </div>
        </div>

        {/* View Rooms Button */}
        <Link
          to={`/hotel/${hotel.id}`}
          className="block w-full bg-[#1abc9c] text-white py-3 rounded-lg hover:bg-[#16a085] transition-all font-['Inter:SemiBold',sans-serif] text-[15px] text-center group/btn relative overflow-hidden"
        >
          <span className="relative z-10">View Rooms</span>
          <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </Link>
      </div>
    </div>
  );
}

export default ListingPageNew;