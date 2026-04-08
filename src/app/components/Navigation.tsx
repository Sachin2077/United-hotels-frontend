import { useState } from "react";
import { Link } from "react-router";
import svgPaths from "../../imports/svg-nkrjt6kvoj";
import { ChevronDown, Globe, User, Menu, X } from "lucide-react";

export function Navigation() {
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-[1840px] mx-auto px-4 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="h-[22px] w-[24px] md:h-[26px] md:w-[28px]">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 28 26"
              >
                <mask fill="white" id="path-1-inside-1_20_512">
                  <path d={svgPaths.p32095b00} />
                </mask>
                <path
                  d={svgPaths.p32095b00}
                  fill="#1ABC9C"
                  mask="url(#path-1-inside-1_20_512)"
                  stroke="#1ABC9C"
                  strokeWidth="0.4"
                />
              </svg>
            </div>
            <span className="font-['Poppins:SemiBold',sans-serif] text-[17px] md:text-[20px] text-[#1abc9c]">
              United Hotels
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="relative">
              <button
                onMouseEnter={() => setIsDestinationsOpen(true)}
                onMouseLeave={() => setIsDestinationsOpen(false)}
                className="flex items-center gap-1 text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px]"
                aria-expanded={isDestinationsOpen}
                aria-haspopup="true"
              >
                Destinations
                <ChevronDown className="w-4 h-4" />
              </button>
              {isDestinationsOpen && (
                <div
                  onMouseEnter={() => setIsDestinationsOpen(true)}
                  onMouseLeave={() => setIsDestinationsOpen(false)}
                  className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-100 py-2 w-48 animate-in fade-in slide-in-from-top-2 duration-200"
                  role="menu"
                >
                  <Link
                    to="/listing"
                    className="block px-4 py-2 text-[#3b3b3b] hover:bg-gray-50 text-[14px] min-h-[44px] flex items-center"
                    role="menuitem"
                  >
                    Sultanahmet
                  </Link>
                  <Link
                    to="/listing"
                    className="block px-4 py-2 text-[#3b3b3b] hover:bg-gray-50 text-[14px] min-h-[44px] flex items-center"
                    role="menuitem"
                  >
                    Taksim & Beyoğlu
                  </Link>
                  <Link
                    to="/listing"
                    className="block px-4 py-2 text-[#3b3b3b] hover:bg-gray-50 text-[14px] min-h-[44px] flex items-center"
                    role="menuitem"
                  >
                    Kadıköy
                  </Link>
                </div>
              )}
            </div>
            <Link
              to="/listing"
              className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
            >
              Hotels
            </Link>
            <Link
              to="/"
              className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
            >
              Neighborhoods
            </Link>
            <Link
              to="/blog"
              className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
            >
              Travel Guide
            </Link>
            <Link
              to="/portal"
              className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
            >
              My Bookings
            </Link>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              className="flex items-center gap-2 text-[#3b3b3b] hover:text-[#1abc9c] transition-colors min-h-[44px] min-w-[44px] justify-center"
              aria-label="Change currency"
            >
              <Globe className="w-4 h-4" />
              <span className="text-[14px]">USD</span>
            </button>
            <button
              className="flex items-center gap-2 text-[#3b3b3b] hover:text-[#1abc9c] transition-colors min-h-[44px] min-w-[44px] justify-center"
              aria-label="Change language"
            >
              <span className="text-[14px]">EN</span>
            </button>

            {/* Login Button with Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsLoginOpen(true)}
                onMouseLeave={() => setIsLoginOpen(false)}
                className="flex items-center gap-2 text-[#3b3b3b] hover:text-[#1abc9c] transition-colors min-h-[44px] px-4 rounded-lg hover:bg-gray-50"
                aria-expanded={isLoginOpen}
                aria-haspopup="true"
              >
                <User className="w-4 h-4" />
                <span className="text-[14px] font-['Inter:Medium',sans-serif]">
                  Login
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {isLoginOpen && (
                <div
                  onMouseEnter={() => setIsLoginOpen(true)}
                  onMouseLeave={() => setIsLoginOpen(false)}
                  className="absolute top-full right-0 pt-2 w-56"
                  role="menu"
                >
                  <div className="bg-white rounded-lg shadow-lg border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Link
                      to="/portal"
                      className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 text-[14px] min-h-[44px] flex flex-col justify-center border-b border-gray-100"
                      role="menuitem"
                    >
                      <div className="font-['Inter:SemiBold',sans-serif]">
                        Guest Portal
                      </div>
                      <div className="text-[12px] text-[#8c8c8c]">
                        Manage bookings
                      </div>
                    </Link>
                    <Link
                      to="/admin/login"
                      className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 text-[14px] min-h-[44px] flex flex-col justify-center"
                      role="menuitem"
                    >
                      <div className="font-['Inter:SemiBold',sans-serif]">
                        Admin Login
                      </div>
                      <div className="text-[12px] text-[#8c8c8c]">
                        Staff access
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex items-center justify-center h-11 w-11 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-[#3b3b3b]" strokeWidth={2} />
            ) : (
              <Menu className="w-6 h-6 text-[#3b3b3b]" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-200">
          <div className="px-4 py-4 space-y-1">
            {/* Destinations */}
            <div className="space-y-1">
              <button
                onClick={() => setIsDestinationsOpen(!isDestinationsOpen)}
                className="w-full flex items-center justify-between px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 rounded-lg transition-colors font-['Inter:Medium',sans-serif] text-[15px]"
              >
                Destinations
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${isDestinationsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isDestinationsOpen && (
                <div className="pl-4 space-y-1">
                  <Link
                    to="/listing"
                    className="block px-4 py-3 text-[#8c8c8c] hover:bg-gray-50 rounded-lg text-[14px]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sultanahmet
                  </Link>
                  <Link
                    to="/listing"
                    className="block px-4 py-3 text-[#8c8c8c] hover:bg-gray-50 rounded-lg text-[14px]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Taksim & Beyoğlu
                  </Link>
                  <Link
                    to="/listing"
                    className="block px-4 py-3 text-[#8c8c8c] hover:bg-gray-50 rounded-lg text-[14px]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Kadıköy
                  </Link>
                </div>
              )}
            </div>

            <a
              href="/#home"
              className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 rounded-lg transition-colors font-['Inter:Medium',sans-serif] text-[15px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="/#why-choose-united-hotels"
              className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 rounded-lg transition-colors font-['Inter:Medium',sans-serif] text-[15px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Why Choose United Hotels
            </a>
            <a
              href="/#featured-hotels"
              className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 rounded-lg transition-colors font-['Inter:Medium',sans-serif] text-[15px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Featured Hotels
            </a>
            <a
              href="/#quality"
              className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 rounded-lg transition-colors font-['Inter:Medium',sans-serif] text-[15px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Quality
            </a>
            <a
              href="/#faqs"
              className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 rounded-lg transition-colors font-['Inter:Medium',sans-serif] text-[15px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              FAQ
            </a>

            {/* Mobile Actions */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="flex items-center gap-3 px-4">
                <button className="flex items-center gap-2 text-[#3b3b3b] hover:text-[#1abc9c] transition-colors py-2">
                  <Globe className="w-4 h-4" />
                  <span className="text-[14px] font-['Inter:Medium',sans-serif]">
                    USD
                  </span>
                </button>
                <div className="w-px h-6 bg-gray-200"></div>
                <button className="flex items-center gap-2 text-[#3b3b3b] hover:text-[#1abc9c] transition-colors py-2">
                  <span className="text-[14px] font-['Inter:Medium',sans-serif]">
                    EN
                  </span>
                </button>
              </div>

              <Link
                to="/portal"
                className="flex items-center gap-3 px-4 py-3 bg-[#1abc9c]/10 text-[#1abc9c] rounded-lg font-['Inter:SemiBold',sans-serif] text-[15px]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="w-5 h-5" />
                Login / Guest Portal
              </Link>

              <Link
                to="/admin/login"
                className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-[#3b3b3b] rounded-lg font-['Inter:Medium',sans-serif] text-[14px]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
