import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Upload, MapPin, Wifi, Car, Utensils, Waves, Dumbbell, Wind, DogIcon, Check } from 'lucide-react';

interface AddHotelWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 1 | 2 | 3 | 4 | 5 | 6;

export function AddHotelWizard({ isOpen, onClose }: AddHotelWizardProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    hotelName: '',
    propertyType: 'hotel',
    stars: '5',
    description: '',
    
    // Step 2: Location
    address: '',
    city: 'Istanbul',
    district: '',
    postalCode: '',
    latitude: '',
    longitude: '',
    
    // Step 3: Images
    mainImage: null,
    additionalImages: [],
    
    // Step 4: Amenities
    amenities: [] as string[],
    
    // Step 5: Policies
    checkInTime: '14:00',
    checkOutTime: '11:00',
    cancellationPolicy: 'flexible',
    childPolicy: 'allowed',
    petPolicy: 'not-allowed',
    
    // Step 6: Room Setup
    roomCount: '',
  });

  const totalSteps = 6;

  const amenitiesList = [
    { id: 'wifi', label: 'Free WiFi', icon: Wifi },
    { id: 'parking', label: 'Free Parking', icon: Car },
    { id: 'breakfast', label: 'Breakfast', icon: Utensils },
    { id: 'pool', label: 'Swimming Pool', icon: Waves },
    { id: 'gym', label: 'Fitness Center', icon: Dumbbell },
    { id: 'ac', label: 'Air Conditioning', icon: Wind },
    { id: 'pets', label: 'Pet Friendly', icon: DogIcon },
  ];

  const toggleAmenity = (amenityId: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(id => id !== amenityId)
        : [...prev.amenities, amenityId]
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((currentStep + 1) as Step);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step);
    }
  };

  const handleSubmit = () => {
    console.log('Hotel data:', formData);
    onClose();
    // Reset form
    setCurrentStep(1);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-[#EAEAEA]">
          <div>
            <h2 className="text-2xl font-semibold text-[#3B3B3B]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Add New Hotel
            </h2>
            <p className="text-sm text-[#8C8C8C] mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              Step {currentStep} of {totalSteps}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#8C8C8C] hover:text-[#3B3B3B] transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-8 py-4 bg-[#FAFAFA] border-b border-[#EAEAEA]">
          <div className="flex items-center justify-between mb-2">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className={`
                  h-2 flex-1 rounded-full transition-colors
                  ${step <= currentStep ? 'bg-[#1ABC9C]' : 'bg-[#EAEAEA]'}
                `} />
                {step < totalSteps && <div className="w-2" />}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-[#8C8C8C]" style={{ fontFamily: 'Inter, sans-serif' }}>
            <span>Basic Info</span>
            <span>Location</span>
            <span>Photos</span>
            <span>Amenities</span>
            <span>Policies</span>
            <span>Rooms</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  Hotel Name *
                </label>
                <input
                  type="text"
                  value={formData.hotelName}
                  onChange={(e) => setFormData({...formData, hotelName: e.target.value})}
                  placeholder="e.g., Grand Palace Hotel"
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    Property Type *
                  </label>
                  <select 
                    value={formData.propertyType}
                    onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  >
                    <option value="hotel">Hotel</option>
                    <option value="resort">Resort</option>
                    <option value="boutique">Boutique Hotel</option>
                    <option value="inn">Inn</option>
                    <option value="apartment">Apartment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    Star Rating *
                  </label>
                  <select
                    value={formData.stars}
                    onChange={(e) => setFormData({...formData, stars: e.target.value})}
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={5}
                  placeholder="Describe your hotel, its unique features, and what makes it special..."
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent resize-none"
                />
                <p className="text-xs text-[#8C8C8C] mt-2">
                  Tip: Highlight unique selling points and nearby attractions
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="e.g., Sultanahmet Meydanı No:1"
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    City *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  >
                    <option value="Istanbul">Istanbul</option>
                    <option value="Ankara">Ankara</option>
                    <option value="Izmir">Izmir</option>
                    <option value="Antalya">Antalya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    District *
                  </label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({...formData, district: e.target.value})}
                    placeholder="e.g., Sultanahmet, Fatih"
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  Postal Code
                </label>
                <input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                  placeholder="e.g., 34122"
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                />
              </div>

              <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg p-4">
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-[#0284C7] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-[#0C4A6E] mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      GPS Coordinates (Optional)
                    </h4>
                    <p className="text-sm text-[#075985] mb-3">
                      Add exact location for better map display
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={formData.latitude}
                        onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                        placeholder="Latitude"
                        className="px-3 py-2 border border-[#BAE6FD] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] text-sm"
                      />
                      <input
                        type="text"
                        value={formData.longitude}
                        onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                        placeholder="Longitude"
                        className="px-3 py-2 border border-[#BAE6FD] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Photos */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  Main Hotel Image *
                </label>
                <div className="border-2 border-dashed border-[#EAEAEA] rounded-lg p-8 text-center hover:border-[#1ABC9C] transition-colors cursor-pointer">
                  <Upload className="h-12 w-12 text-[#8C8C8C] mx-auto mb-3" />
                  <p className="text-sm font-medium text-[#3B3B3B] mb-1">
                    Drop your main image here, or click to browse
                  </p>
                  <p className="text-xs text-[#8C8C8C]">
                    Recommended: 1920x1080px, JPG or PNG, max 5MB
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  Additional Photos (Optional)
                </label>
                <div className="border-2 border-dashed border-[#EAEAEA] rounded-lg p-6 text-center hover:border-[#1ABC9C] transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 text-[#8C8C8C] mx-auto mb-2" />
                  <p className="text-sm font-medium text-[#3B3B3B] mb-1">
                    Add more photos
                  </p>
                  <p className="text-xs text-[#8C8C8C]">
                    Upload up to 20 additional images
                  </p>
                </div>
              </div>

              <div className="bg-[#FEF3C7] border border-[#FDE047] rounded-lg p-4">
                <h4 className="font-medium text-[#92400E] mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  📸 Photo Best Practices
                </h4>
                <ul className="text-sm text-[#92400E] space-y-1">
                  <li>• Use high-quality, well-lit professional photos</li>
                  <li>• Show exterior, lobby, rooms, amenities, and dining areas</li>
                  <li>• Avoid photos with guests for privacy</li>
                  <li>• Keep photos current and representative of actual property</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 4: Amenities */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-4">
                  Select Amenities *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {amenitiesList.map((amenity) => {
                    const Icon = amenity.icon;
                    const isSelected = formData.amenities.includes(amenity.id);
                    return (
                      <button
                        key={amenity.id}
                        type="button"
                        onClick={() => toggleAmenity(amenity.id)}
                        className={`
                          flex items-center gap-3 p-4 rounded-lg border-2 transition-all text-left
                          ${isSelected 
                            ? 'border-[#1ABC9C] bg-[#1ABC9C]/5' 
                            : 'border-[#EAEAEA] hover:border-[#1ABC9C]/50'
                          }
                        `}
                      >
                        <div className={`
                          h-10 w-10 rounded-lg flex items-center justify-center
                          ${isSelected ? 'bg-[#1ABC9C]' : 'bg-[#FAFAFA]'}
                        `}>
                          <Icon className={`h-5 w-5 ${isSelected ? 'text-white' : 'text-[#8C8C8C]'}`} />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-[#3B3B3B]">{amenity.label}</div>
                        </div>
                        {isSelected && (
                          <Check className="h-5 w-5 text-[#1ABC9C]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#DCFCE7] border border-[#86EFAC] rounded-lg p-4">
                <p className="text-sm text-[#166534]">
                  <strong>Tip:</strong> Hotels with more amenities typically get 23% more bookings. Select all that apply.
                </p>
              </div>
            </div>
          )}

          {/* Step 5: Policies */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    Check-in Time *
                  </label>
                  <input
                    type="time"
                    value={formData.checkInTime}
                    onChange={(e) => setFormData({...formData, checkInTime: e.target.value})}
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    Check-out Time *
                  </label>
                  <input
                    type="time"
                    value={formData.checkOutTime}
                    onChange={(e) => setFormData({...formData, checkOutTime: e.target.value})}
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  Cancellation Policy *
                </label>
                <select
                  value={formData.cancellationPolicy}
                  onChange={(e) => setFormData({...formData, cancellationPolicy: e.target.value})}
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                >
                  <option value="flexible">Flexible (Free cancellation up to 24h before)</option>
                  <option value="moderate">Moderate (Free cancellation up to 5 days before)</option>
                  <option value="strict">Strict (No refund)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    Children Policy *
                  </label>
                  <select
                    value={formData.childPolicy}
                    onChange={(e) => setFormData({...formData, childPolicy: e.target.value})}
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  >
                    <option value="allowed">Children Welcome</option>
                    <option value="age-restricted">Minimum Age Required</option>
                    <option value="not-allowed">Adults Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                    Pet Policy *
                  </label>
                  <select
                    value={formData.petPolicy}
                    onChange={(e) => setFormData({...formData, petPolicy: e.target.value})}
                    className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                  >
                    <option value="allowed">Pets Allowed</option>
                    <option value="allowed-fee">Pets Allowed (with fee)</option>
                    <option value="not-allowed">No Pets</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Room Setup */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#3B3B3B] mb-2">
                  How many rooms does your hotel have? *
                </label>
                <input
                  type="number"
                  value={formData.roomCount}
                  onChange={(e) => setFormData({...formData, roomCount: e.target.value})}
                  placeholder="e.g., 48"
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"
                />
              </div>

              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg p-6 text-center">
                <h4 className="font-semibold text-[#1E40AF] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  🎉 You're Almost Done!
                </h4>
                <p className="text-sm text-[#1E3A8A] mb-4">
                  After creating your hotel, you'll be able to add individual room types with their own pricing, photos, and details.
                </p>
                <div className="bg-white rounded-lg p-4 text-left">
                  <p className="text-sm font-medium text-[#3B3B3B] mb-2">Next steps after hotel creation:</p>
                  <ul className="text-sm text-[#8C8C8C] space-y-1">
                    <li>• Add room types (Deluxe, Standard, Suite, etc.)</li>
                    <li>• Set pricing for direct bookings and OTA comparison</li>
                    <li>• Upload room-specific photos</li>
                    <li>• Configure availability calendar</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-8 py-6 border-t border-[#EAEAEA] bg-[#FAFAFA]">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors
              ${currentStep === 1
                ? 'text-[#8C8C8C] cursor-not-allowed'
                : 'text-[#3B3B3B] hover:bg-[#EAEAEA]'
              }
            `}
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          <div className="text-sm text-[#8C8C8C]">
            Step {currentStep} of {totalSteps}
          </div>

          {currentStep < totalSteps ? (
            <button
              onClick={nextStep}
              className="flex items-center gap-2 px-6 py-3 bg-[#1ABC9C] text-white rounded-lg hover:bg-[#16A085] transition-colors font-semibold"
            >
              Next
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-8 py-3 bg-[#1ABC9C] text-white rounded-lg hover:bg-[#16A085] transition-colors font-semibold"
            >
              <Check className="h-5 w-5" />
              Create Hotel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
