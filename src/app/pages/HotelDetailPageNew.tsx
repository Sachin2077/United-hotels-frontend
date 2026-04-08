import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useBooking } from "../context/BookingContext";
import { hotels } from "../data/mockData";
import {
  MapPin,
  Star,
  Wifi,
  Snowflake,
  Coffee,
  Plane,
  Check,
  Clock,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Users,
  DollarSign,
  Shield,
  TrendingDown,
  Eye,
  Sparkles,
  Maximize2,
  Bed,
  User2,
} from "lucide-react";

interface Room {
  id: string;
  name: string;
  image: string;
  size: number;
  beds: string;
  maxGuests: number;
  price: number;
  otaPrice: number;
  amenities: string[];
  cancellation: string;
  availability: number;
}

export function HotelDetailPageNew() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setHotel, setRoom, setDates, setGuests } = useBooking();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [checkIn, setCheckIn] = useState("10 March 2026");
  const [checkOut, setCheckOut] = useState("19 March 2026");
  const [guests, setGuestsState] = useState(2);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  // Find hotel by ID
  const hotelData = hotels.find((h) => h.id === id);

  // Redirect if hotel not found
  useEffect(() => {
    if (!hotelData) {
      navigate("/listing");
    }
  }, [hotelData, navigate]);

  if (!hotelData) {
    return null;
  }

  // Transform hotel data for component
  const hotel = {
    id: hotelData.id,
    name: hotelData.name,
    location: hotelData.location,
    rating: hotelData.rating,
    reviews: hotelData.reviewCount,
    description: hotelData.description,
    images: [hotelData.image], // Use main image, could expand to multiple if available
    amenities: hotelData.amenities.map((amenity) => {
      // Map common amenities to appropriate icons
      const getIcon = (name: string) => {
        if (name.toLowerCase().includes("wifi"))
          return <Wifi className="w-5 h-5" />;
        if (
          name.toLowerCase().includes("air") ||
          name.toLowerCase().includes("ac")
        )
          return <Snowflake className="w-5 h-5" />;
        if (
          name.toLowerCase().includes("breakfast") ||
          name.toLowerCase().includes("coffee")
        )
          return <Coffee className="w-5 h-5" />;
        if (
          name.toLowerCase().includes("airport") ||
          name.toLowerCase().includes("shuttle")
        )
          return <Plane className="w-5 h-5" />;
        return <Check className="w-5 h-5" />;
      };

      return {
        icon: getIcon(amenity),
        name: amenity,
        description: amenity,
      };
    }),
    highlights: [
      `Located in ${hotelData.district}`,
      `${hotelData.totalRooms} rooms available`,
      "Free cancellation available",
      "24/7 customer support",
    ],
  };

  // Transform room data
  const rooms: Room[] = hotelData.rooms.map((room) => ({
    id: room.id,
    name: room.name,
    image: room.image,
    size: parseInt(room.size.replace(" m²", "")) || 20,
    beds: room.bedType,
    maxGuests: room.maxGuests,
    price: room.directPrice,
    otaPrice: room.otaPrice,
    amenities: room.amenities,
    cancellation: room.cancellationPolicy,
    availability: room.available,
  }));

  const handleRoomSelect = (room: Room) => {
    setSelectedRoomId(room.id);

    // Update booking context
    setHotel({
      id: hotel.id,
      name: hotel.name,
      location: hotel.location,
      image: hotel.images[0],
    });

    setRoom({
      id: room.id,
      name: room.name,
      price: room.price,
    });

    // Parse dates and set in context
    setDates("2026-03-10", "2026-03-19");
    setGuests(guests);
  };

  const handleContinueToBook = () => {
    if (selectedRoomId) {
      navigate("/booking/step1");
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % hotel.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + hotel.images.length) % hotel.images.length,
    );
  };

  const nights = 3; // Calculated from check-in/check-out
  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);
  const fullStars = Math.floor(hotel.rating);
  const hasHalfStar = hotel.rating % 1 >= 0.5;

  return (
    <div className="bg-[#fafafa] min-h-screen pb-0 md:pb-0">
      <Navigation />

      <main className="max-w-[1840px] mx-auto px-4 md:px-10 py-4 md:py-10 pb-24 md:pb-10">
        {/* Breadcrumb - Hidden on mobile */}
        <div className="hidden md:block mb-6">
          <div className="flex items-center gap-2 text-[14px]">
            <Link
              to="/"
              className="text-[#8c8c8c] hover:text-[#1abc9c] font-['Inter:Regular',sans-serif]"
            >
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#8c8c8c]" />
            <Link
              to="/listing"
              className="text-[#8c8c8c] hover:text-[#1abc9c] font-['Inter:Regular',sans-serif]"
            >
              Hotels in Turkey
            </Link>
            <ChevronRight className="w-4 h-4 text-[#8c8c8c]" />
            <span className="text-[#3b3b3b] font-['Inter:Medium',sans-serif]">
              {hotel.name}
            </span>
          </div>
        </div>

        <div className="flex flex-col md:grid md:grid-cols-[1fr_400px] gap-6 md:gap-8">
          {/* Main Content - Full width on mobile */}
          <div>
            {/* Hero Gallery - Responsive */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mb-6 md:mb-8 md:h-[480px]">
              {/* Mobile: Single large image with carousel */}
              <div className="md:hidden relative rounded-2xl overflow-hidden h-[280px]">
                <img
                  src={hotel.images[currentImageIndex]}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />

                {/* Image Counter */}
                <div className="absolute bottom-3 right-3 bg-black/60 text-white px-3 py-1.5 rounded-lg font-['Inter:SemiBold',sans-serif] text-[12px]">
                  {currentImageIndex + 1} / {hotel.images.length}
                </div>

                {/* Navigation Arrows */}
                {hotel.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                    >
                      <ChevronLeft className="w-5 h-5 text-[#3b3b3b]" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                    >
                      <ChevronRight className="w-5 h-5 text-[#3b3b3b]" />
                    </button>
                  </>
                )}
              </div>

              {/* Desktop: Grid layout */}
              {/* Main Large Image */}
              <div className="hidden md:block col-span-1 row-span-2 relative rounded-2xl overflow-hidden group">
                <img
                  src={hotel.images[0]}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
              </div>

              {/* Two Smaller Images */}
              <div className="hidden md:block relative rounded-2xl overflow-hidden group">
                <img
                  src={hotel.images[1]}
                  alt={`${hotel.name} - Room`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
              </div>

              <div className="hidden md:block relative rounded-2xl overflow-hidden group">
                <img
                  src={hotel.images[2]}
                  alt={`${hotel.name} - View`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />

                {/* View All Photos Button */}
                <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg">
                    <Eye className="w-5 h-5" />
                    <span className="font-['Inter:SemiBold',sans-serif] text-[15px]">
                      View all photos
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Hotel Header */}
            <div className="bg-white rounded-2xl p-5 md:p-8 mb-4 md:mb-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h1 className="font-['Poppins:Bold',sans-serif] text-[24px] md:text-[36px] leading-[32px] md:leading-[44px] text-[#3b3b3b] mb-3">
                    {hotel.name}
                  </h1>

                  <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-[#1abc9c]" />
                      <span className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#6b7280]">
                        {hotel.location}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {[...Array(fullStars)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 md:w-4 md:h-4 fill-[#FFA500] text-[#FFA500]"
                          />
                        ))}
                        {hasHalfStar && (
                          <Star
                            className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFA500]"
                            style={{ fill: "url(#halfStar)" }}
                          />
                        )}
                        {[...Array(5 - fullStars - (hasHalfStar ? 1 : 0))].map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#E5E7EB]"
                            />
                          ),
                        )}
                      </div>
                      <span className="font-['Inter:Bold',sans-serif] text-[14px] md:text-[15px] text-[#3b3b3b]">
                        {hotel.rating}
                      </span>
                      <span className="font-['Inter:Regular',sans-serif] text-[13px] md:text-[14px] text-[#8c8c8c]">
                        ({hotel.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trust Badge */}
                <div className="bg-gradient-to-br from-[#1abc9c]/10 to-[#1abc9c]/5 border border-[#1abc9c]/20 rounded-xl p-3 md:p-4 text-center self-start">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Shield className="w-4 h-4 md:w-5 md:h-5 text-[#1abc9c]" />
                    <span className="font-['Inter:Bold',sans-serif] text-[13px] md:text-[14px] text-[#1abc9c]">
                      Verified
                    </span>
                  </div>
                  <div className="font-['Inter:Regular',sans-serif] text-[11px] md:text-[12px] text-[#6b7280]">
                    By United Hotels
                  </div>
                </div>
              </div>

              <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#4b5563] leading-[22px] md:leading-[26px]">
                {hotel.description}
              </p>

              {/* Highlights */}
              <div className="mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
                {hotel.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-[#1abc9c]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#1abc9c]" />
                    </div>
                    <span className="font-['Inter:Medium',sans-serif] text-[13px] md:text-[14px] text-[#3b3b3b]">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hotel Amenities */}
            <div className="bg-white rounded-2xl p-5 md:p-8 mb-4 md:mb-6">
              <h2 className="font-['Poppins:SemiBold',sans-serif] text-[20px] md:text-[24px] text-[#3b3b3b] mb-4 md:mb-6">
                Hotel Amenities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {hotel.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 md:gap-4 p-3 md:p-4 bg-[#fafafa] rounded-xl border border-[#eaeaea] hover:border-[#1abc9c] hover:bg-white transition-all group"
                  >
                    <div className="bg-[#1abc9c]/10 p-2 md:p-2.5 rounded-lg text-[#1abc9c] group-hover:bg-[#1abc9c] group-hover:text-white transition-colors">
                      {amenity.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-['Inter:SemiBold',sans-serif] text-[14px] md:text-[15px] text-[#3b3b3b] mb-0.5">
                        {amenity.name}
                      </div>
                      <div className="font-['Inter:Regular',sans-serif] text-[12px] md:text-[13px] text-[#8c8c8c]">
                        {amenity.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Available Rooms Section */}
            <div className="bg-white rounded-2xl p-5 md:p-8">
              <h2 className="font-['Poppins:SemiBold',sans-serif] text-[22px] md:text-[28px] text-[#3b3b3b] mb-4 md:mb-6">
                Choose Your Room
              </h2>

              {/* Room Cards */}
              <div className="space-y-4 md:space-y-6">
                {rooms.map((room) => {
                  const savings = room.otaPrice - room.price;
                  const savingsPercent = Math.round(
                    (savings / room.otaPrice) * 100,
                  );
                  const isSelected = selectedRoomId === room.id;

                  return (
                    <div
                      key={room.id}
                      className={`border-2 rounded-2xl overflow-hidden transition-all ${
                        isSelected
                          ? "border-[#1abc9c] shadow-xl bg-[#1abc9c]/5"
                          : "border-[#eaeaea] hover:border-[#1abc9c]/50 hover:shadow-lg bg-white"
                      }`}
                    >
                      {/* Mobile: Vertical Layout */}
                      <div className="md:hidden">
                        {/* Room Image */}
                        <div className="relative h-[200px] overflow-hidden">
                          <img
                            src={room.image}
                            alt={room.name}
                            className="w-full h-full object-cover"
                          />

                          {/* Savings Badge */}
                          {savings > 0 && (
                            <div className="absolute top-3 right-3 bg-[#10b981] text-white px-3 py-1.5 rounded-lg shadow-lg font-['Inter:Bold',sans-serif] text-[12px] flex items-center gap-1">
                              <TrendingDown className="w-3.5 h-3.5" />
                              Save ${savings}
                            </div>
                          )}
                        </div>

                        {/* Room Content */}
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="font-['Poppins:SemiBold',sans-serif] text-[18px] text-[#3b3b3b] flex-1">
                              {room.name}
                            </h3>

                            {/* Price - Mobile */}
                            <div className="text-right ml-3">
                              {room.otaPrice > room.price && (
                                <div className="flex items-center gap-1 mb-1">
                                  <span className="font-['Inter:Regular',sans-serif] text-[12px] text-[#8c8c8c] line-through">
                                    ${room.otaPrice}
                                  </span>
                                  <span className="bg-[#10b981] text-white px-1.5 py-0.5 rounded text-[10px] font-['Inter:Bold',sans-serif]">
                                    -{savingsPercent}%
                                  </span>
                                </div>
                              )}
                              <div className="font-['Poppins:Bold',sans-serif] text-[24px] leading-[24px] text-[#1abc9c]">
                                ${room.price}
                              </div>
                              <div className="font-['Inter:Regular',sans-serif] text-[12px] text-[#6b7280]">
                                per night
                              </div>
                            </div>
                          </div>

                          {/* Room Specs */}
                          <div className="flex flex-wrap items-center gap-2 mb-3 text-[13px] text-[#6b7280]">
                            <div className="flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span className="font-['Inter:Regular',sans-serif]">
                                {room.size}m²
                              </span>
                            </div>
                            <div className="w-1 h-1 bg-[#d1d5db] rounded-full" />
                            <div className="flex items-center gap-1">
                              <Bed className="w-3.5 h-3.5" />
                              <span className="font-['Inter:Regular',sans-serif]">
                                {room.beds}
                              </span>
                            </div>
                            <div className="w-1 h-1 bg-[#d1d5db] rounded-full" />
                            <div className="flex items-center gap-1">
                              <User2 className="w-3.5 h-3.5" />
                              <span className="font-['Inter:Regular',sans-serif]">
                                Up to {room.maxGuests}
                              </span>
                            </div>
                          </div>

                          {/* Amenities */}
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {room.amenities
                              .slice(0, 4)
                              .map((amenity, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-[#f9fafb] border border-[#eaeaea] text-[#6b7280] rounded-md text-[11px] font-['Inter:Medium',sans-serif]"
                                >
                                  {amenity}
                                </span>
                              ))}
                          </div>

                          {/* Cancellation */}
                          <div className="bg-[#d1fae5] border border-[#86efac] rounded-lg p-2.5 flex items-start gap-2 mb-3">
                            <Check className="w-4 h-4 text-[#10b981] mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-['Inter:SemiBold',sans-serif] text-[12px] text-[#059669] mb-0.5">
                                Free Cancellation
                              </div>
                              <div className="font-['Inter:Regular',sans-serif] text-[11px] text-[#047857]">
                                {room.cancellation}
                              </div>
                            </div>
                          </div>

                          {room.availability <= 3 && (
                            <div className="inline-flex items-center gap-1.5 bg-[#fee2e2] border border-[#fca5a5] text-[#dc2626] px-2.5 py-1 rounded-lg font-['Inter:Bold',sans-serif] text-[11px] mb-3">
                              <Clock className="w-3.5 h-3.5" />
                              Only {room.availability} left
                            </div>
                          )}

                          {/* Select Button - Mobile */}
                          <button
                            onClick={() => handleRoomSelect(room)}
                            className={`w-full py-3 rounded-xl font-['Inter:Bold',sans-serif] text-[15px] transition-all min-h-[48px] ${
                              isSelected
                                ? "bg-[#1abc9c] text-white"
                                : "bg-[#1abc9c] text-white hover:bg-[#16a085]"
                            }`}
                          >
                            {isSelected ? (
                              <span className="flex items-center justify-center gap-2">
                                <Check className="w-5 h-5" />
                                Selected
                              </span>
                            ) : (
                              "Select This Room"
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Desktop: Horizontal Layout */}
                      <div className="hidden md:grid grid-cols-[320px_1fr] gap-6 p-6">
                        {/* Room Image */}
                        <div className="relative rounded-xl overflow-hidden group/img">
                          <img
                            src={room.image}
                            alt={room.name}
                            className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700"
                          />

                          {/* Savings Badge */}
                          {savings > 0 && (
                            <div className="absolute top-3 right-3 bg-[#10b981] text-white px-3 py-1.5 rounded-lg shadow-lg font-['Inter:Bold',sans-serif] text-[13px] flex items-center gap-1">
                              <TrendingDown className="w-3.5 h-3.5" />
                              Save ${savings}
                            </div>
                          )}
                        </div>

                        {/* Room Details */}
                        <div className="flex flex-col">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <h3 className="font-['Poppins:SemiBold',sans-serif] text-[22px] text-[#3b3b3b] mb-3">
                                  {room.name}
                                </h3>

                                {/* Room Specs */}
                                <div className="flex items-center gap-4 mb-4">
                                  <div className="flex items-center gap-2 text-[#6b7280]">
                                    <Maximize2 className="w-4 h-4" />
                                    <span className="font-['Inter:Regular',sans-serif] text-[14px]">
                                      {room.size}m²
                                    </span>
                                  </div>
                                  <div className="w-1 h-1 bg-[#d1d5db] rounded-full" />
                                  <div className="flex items-center gap-2 text-[#6b7280]">
                                    <Bed className="w-4 h-4" />
                                    <span className="font-['Inter:Regular',sans-serif] text-[14px]">
                                      {room.beds}
                                    </span>
                                  </div>
                                  <div className="w-1 h-1 bg-[#d1d5db] rounded-full" />
                                  <div className="flex items-center gap-2 text-[#6b7280]">
                                    <User2 className="w-4 h-4" />
                                    <span className="font-['Inter:Regular',sans-serif] text-[14px]">
                                      Up to {room.maxGuests} guests
                                    </span>
                                  </div>
                                </div>

                                {/* Amenities Grid */}
                                <div className="grid grid-cols-2 gap-2 mb-4">
                                  {room.amenities
                                    .slice(0, 6)
                                    .map((amenity, index) => (
                                      <div
                                        key={index}
                                        className="flex items-center gap-2"
                                      >
                                        <Check className="w-3.5 h-3.5 text-[#1abc9c]" />
                                        <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#3b3b3b]">
                                          {amenity}
                                        </span>
                                      </div>
                                    ))}
                                </div>

                                {/* Cancellation Policy */}
                                <div className="bg-[#d1fae5] border border-[#86efac] rounded-xl p-3 flex items-start gap-2">
                                  <Check className="w-5 h-5 text-[#10b981] mt-0.5 flex-shrink-0" />
                                  <div>
                                    <div className="font-['Inter:SemiBold',sans-serif] text-[13px] text-[#059669] mb-0.5">
                                      Free Cancellation
                                    </div>
                                    <div className="font-['Inter:Regular',sans-serif] text-[12px] text-[#047857]">
                                      {room.cancellation}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Pricing Column */}
                              <div className="ml-6 text-right flex-shrink-0">
                                {room.otaPrice > room.price && (
                                  <div className="mb-2">
                                    <div className="flex items-center justify-end gap-2 mb-1">
                                      <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#8c8c8c] line-through">
                                        ${room.otaPrice}
                                      </span>
                                      <span className="bg-[#10b981] text-white px-2 py-0.5 rounded text-[12px] font-['Inter:Bold',sans-serif]">
                                        -{savingsPercent}%
                                      </span>
                                    </div>
                                  </div>
                                )}
                                <div className="font-['Poppins:Bold',sans-serif] text-[36px] leading-[36px] text-[#1abc9c] mb-1">
                                  ${room.price}
                                </div>
                                <div className="font-['Inter:Regular',sans-serif] text-[14px] text-[#6b7280] mb-3">
                                  per night
                                </div>

                                {room.availability <= 3 && (
                                  <div className="inline-flex items-center gap-1.5 bg-[#fee2e2] border border-[#fca5a5] text-[#dc2626] px-3 py-1.5 rounded-lg font-['Inter:Bold',sans-serif] text-[12px] mb-4">
                                    <Clock className="w-3.5 h-3.5" />
                                    Only {room.availability} left
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Select Button */}
                          <button
                            onClick={() => handleRoomSelect(room)}
                            className={`w-full py-4 rounded-xl font-['Inter:Bold',sans-serif] text-[16px] transition-all relative overflow-hidden group/btn ${
                              isSelected
                                ? "bg-[#1abc9c] text-white"
                                : "bg-[#1abc9c] text-white hover:bg-[#16a085]"
                            }`}
                          >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                              {isSelected ? (
                                <>
                                  <Check className="w-5 h-5" />
                                  Selected
                                </>
                              ) : (
                                "Select This Room"
                              )}
                            </span>
                            {!isSelected && (
                              <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Booking Card - Desktop Only */}
          <div className="hidden md:block">
            <div className="sticky top-6">
              <div className="bg-white rounded-2xl border-2 border-[#1abc9c] p-8 shadow-xl">
                <div className="mb-6">
                  <div className="font-['Poppins:SemiBold',sans-serif] text-[20px] text-[#3b3b3b] mb-2">
                    Your Booking
                  </div>
                  <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#6b7280]">
                    Complete your reservation
                  </p>
                </div>

                {/* Dates Display */}
                <div className="bg-[#fafafa] rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <div className="font-['Inter:Medium',sans-serif] text-[11px] text-[#8c8c8c] uppercase tracking-wide mb-1">
                        Check-in
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#1abc9c]" />
                        <span className="font-['Inter:SemiBold',sans-serif] text-[14px] text-[#3b3b3b]">
                          {checkIn}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-[#eaeaea] mb-3" />

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <div className="font-['Inter:Medium',sans-serif] text-[11px] text-[#8c8c8c] uppercase tracking-wide mb-1">
                        Check-out
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#1abc9c]" />
                        <span className="font-['Inter:SemiBold',sans-serif] text-[14px] text-[#3b3b3b]">
                          {checkOut}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-[#eaeaea] mb-3" />

                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-['Inter:Medium',sans-serif] text-[11px] text-[#8c8c8c] uppercase tracking-wide mb-1">
                        Guests
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#1abc9c]" />
                        <span className="font-['Inter:SemiBold',sans-serif] text-[14px] text-[#3b3b3b]">
                          {guests} guests
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#eaeaea]">
                    <div className="flex items-center justify-between">
                      <span className="font-['Inter:Medium',sans-serif] text-[13px] text-[#6b7280]">
                        Total nights
                      </span>
                      <span className="font-['Inter:Bold',sans-serif] text-[14px] text-[#3b3b3b]">
                        {nights} nights
                      </span>
                    </div>
                  </div>
                </div>

                {/* Selected Room Summary */}
                {selectedRoom ? (
                  <div className="mb-6">
                    <div className="bg-gradient-to-br from-[#1abc9c]/10 to-[#1abc9c]/5 border border-[#1abc9c]/20 rounded-xl p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-[#1abc9c] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                          <Check className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="font-['Inter:Bold',sans-serif] text-[15px] text-[#3b3b3b] mb-1">
                            {selectedRoom.name}
                          </div>
                          <div className="font-['Inter:Regular',sans-serif] text-[13px] text-[#6b7280]">
                            {selectedRoom.beds} • Up to {selectedRoom.maxGuests}{" "}
                            guests
                          </div>
                        </div>
                      </div>

                      {/* Price Breakdown */}
                      <div className="space-y-2 pt-3 border-t border-[#1abc9c]/20">
                        <div className="flex items-center justify-between">
                          <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#6b7280]">
                            ${selectedRoom.price} × {nights} nights
                          </span>
                          <span className="font-['Inter:SemiBold',sans-serif] text-[14px] text-[#3b3b3b]">
                            ${selectedRoom.price * nights}
                          </span>
                        </div>

                        {selectedRoom.otaPrice > selectedRoom.price && (
                          <div className="flex items-center justify-between">
                            <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#10b981]">
                              Direct booking savings
                            </span>
                            <span className="font-['Inter:Bold',sans-serif] text-[14px] text-[#10b981]">
                              -$
                              {(selectedRoom.otaPrice - selectedRoom.price) *
                                nights}
                            </span>
                          </div>
                        )}

                        <div className="h-px bg-[#1abc9c]/20 my-3" />

                        <div className="flex items-center justify-between">
                          <span className="font-['Inter:Bold',sans-serif] text-[16px] text-[#3b3b3b]">
                            Total Price
                          </span>
                          <span className="font-['Poppins:Bold',sans-serif] text-[24px] text-[#1abc9c]">
                            ${selectedRoom.price * nights}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mb-6 bg-[#fef3c7] border border-[#fbbf24] rounded-xl p-4 text-center">
                    <Sparkles className="w-6 h-6 text-[#f59e0b] mx-auto mb-2" />
                    <p className="font-['Inter:Medium',sans-serif] text-[14px] text-[#92400e]">
                      Select a room to continue
                    </p>
                  </div>
                )}

                {/* Continue Button */}
                <button
                  onClick={handleContinueToBook}
                  disabled={!selectedRoomId}
                  className="w-full bg-[#1abc9c] text-white py-4 rounded-xl hover:bg-[#16a085] transition-all font-['Inter:Bold',sans-serif] text-[16px] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#1abc9c] mb-4 relative overflow-hidden group/btn"
                >
                  <span className="relative z-10">Continue to Book</span>
                  {selectedRoomId && (
                    <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  )}
                </button>

                {/* Trust Indicators */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#6b7280]">
                    <Check className="w-4 h-4 text-[#10b981]" />
                    <span className="font-['Inter:Regular',sans-serif] text-[13px]">
                      Free cancellation
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6b7280]">
                    <Shield className="w-4 h-4 text-[#10b981]" />
                    <span className="font-['Inter:Regular',sans-serif] text-[13px]">
                      Secure payment
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6b7280]">
                    <DollarSign className="w-4 h-4 text-[#10b981]" />
                    <span className="font-['Inter:Regular',sans-serif] text-[13px]">
                      Best price guarantee
                    </span>
                  </div>
                </div>
              </div>

              {/* Need Help Card */}
              <div className="mt-6 bg-gradient-to-br from-[#f3f4f6] to-white rounded-2xl p-6 border border-[#eaeaea]">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#1abc9c]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Coffee className="w-6 h-6 text-[#1abc9c]" />
                  </div>
                  <h3 className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#3b3b3b] mb-2">
                    Need Help?
                  </h3>
                  <p className="font-['Inter:Regular',sans-serif] text-[13px] text-[#6b7280] mb-4">
                    Our local team is here 24/7 via WhatsApp
                  </p>
                  <button className="text-[#1abc9c] font-['Inter:SemiBold',sans-serif] text-[14px] hover:text-[#16a085] transition-colors">
                    Contact Support →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom Booking Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#eaeaea] shadow-2xl z-50 safe-area-inset-bottom">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            {/* Price Info */}
            <div className="flex-1">
              {selectedRoom ? (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-['Poppins:Bold',sans-serif] text-[24px] leading-[24px] text-[#1abc9c]">
                      ${selectedRoom.price * nights}
                    </span>
                    <span className="font-['Inter:Regular',sans-serif] text-[12px] text-[#6b7280]">
                      total
                    </span>
                  </div>
                  <div className="font-['Inter:Regular',sans-serif] text-[12px] text-[#8c8c8c]">
                    ${selectedRoom.price}/night • {nights} nights
                  </div>
                </>
              ) : (
                <div className="font-['Inter:Medium',sans-serif] text-[14px] text-[#6b7280]">
                  Select a room first
                </div>
              )}
            </div>

            {/* Book Button */}
            <button
              onClick={handleContinueToBook}
              disabled={!selectedRoomId}
              className="bg-[#1abc9c] text-white px-6 py-3 rounded-xl hover:bg-[#16a085] transition-all font-['Inter:Bold',sans-serif] text-[15px] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#1abc9c] min-h-[48px] flex items-center justify-center gap-2 flex-shrink-0"
            >
              {selectedRoomId ? (
                <>
                  Book Now
                  <ChevronRight className="w-4 h-4" />
                </>
              ) : (
                "Select Room"
              )}
            </button>
          </div>
        </div>
      </div>

      <Footer />

      {/* SVG Gradient for Half Star */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="halfStar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="50%" stopColor="#E5E7EB" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default HotelDetailPageNew;
