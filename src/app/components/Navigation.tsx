import { useState } from "react";
import { Link, useLocation } from "react-router";
import svgPaths from "../../imports/svg-nkrjt6kvoj";
import { ChevronDown, Globe, User } from "lucide-react";

export function Navigation() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isListingPage = location.pathname === '/listing';
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-[1840px] mx-auto px-10">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="h-[26px] w-[28px]">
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
            <span className="font-['Poppins:SemiBold',sans-serif] text-[20px] text-[#1abc9c]">
              United Hotels
            </span>
          </Link>

          {/* Main Navigation */}
          <div className="flex items-center gap-8">
            {isHomePage ? (
              <>
                <a
                  href="#home"
                  className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
                >
                  Home
                </a>
                <a
                  href="#why-choose-us"
                  className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
                >
                  Why Choose Us
                </a>
                <a
                  href="#best-value-picks"
                  className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
                >
                  Best Value Picks
                </a>
                <a
                  href="#quality-promise"
                  className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
                >
                  Quality Promise
                </a>
                <a
                  href="#faqs"
                  className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
                >
                  FAQs
                </a>
                <a
                  href="#cta"
                  className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center"
                >
                  CTA
                </a>
              </>
            ) : isListingPage ? (
              <>
                <Link to="/" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  Home
                </Link>
                <Link to="/listing" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  Hotels
                </Link>
                <Link to="/blog" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  Travel Guide
                </Link>
                <Link to="/portal" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  My Bookings
                </Link>
              </>
            ) : (
              <>
                <Link to="/" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  Home
                </Link>
                <Link to="/listing" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  Hotels
                </Link>
                <Link to="/blog" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  Travel Guide
                </Link>
                <Link to="/portal" className="text-[#3b3b3b] hover:text-[#1abc9c] transition-colors font-['Inter:Medium',sans-serif] text-[15px] min-h-[44px] flex items-center">
                  My Bookings
                </Link>
              </>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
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
                <span className="text-[14px] font-['Inter:Medium',sans-serif]">Login</span>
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
                      <span className="font-['Inter:SemiBold',sans-serif]">Guest Account</span>
                      <span className="text-xs text-[#8c8c8c] mt-0.5">View and manage your bookings</span>
                    </Link>
                    <Link
                      to="/admin/login"
                      className="block px-4 py-3 text-[#3b3b3b] hover:bg-gray-50 text-[14px] min-h-[44px] flex flex-col justify-center"
                      role="menuitem"
                    >
                      <span className="font-['Inter:SemiBold',sans-serif]">Staff Portal</span>
                      <span className="text-xs text-[#8c8c8c] mt-0.5">Access admin dashboard</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/listing"
              className="bg-[#1abc9c] text-white px-6 py-2.5 rounded-lg hover:bg-[#16a085] transition-all hover:shadow-lg font-['Inter:SemiBold',sans-serif] text-[14px] min-h-[44px] flex items-center"
            >
              Find Hotels
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
