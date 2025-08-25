import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/layout/Header';
import { SearchForm } from './components/search/SearchForm';
import { TravelOptionCard } from './components/search/TravelOptionCard';
import { BookingModal } from './components/booking/BookingModal';
import { AuthModal } from './components/auth/AuthModal';
import { SearchFilters, TravelOption } from './types';
import { travelService } from './services/travelService';
import toast from 'react-hot-toast';

function AppContent() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState<TravelOption | null>(null);
  const [searchResults, setSearchResults] = useState<TravelOption[]>([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  
  const { user } = useAuth();

  const handleSearch = async (filters: SearchFilters) => {
    setSearching(true);
    setHasSearched(true);
    
    try {
      // For demo purposes, use mock data
      const results = travelService.getMockTravelOptions();
      setSearchResults(results);
      toast.success(`Found ${results.length} travel options`);
    } catch (error) {
      toast.error('Failed to search travel options');
      console.error('Search error:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectOption = (option: TravelOption) => {
    if (!user) {
      setShowAuthModal(true);
      toast.error('Please sign in to book tickets');
      return;
    }
    
    setSelectedOption(option);
    setShowBookingModal(true);
  };

  const handleBookingComplete = () => {
    toast.success('Booking completed successfully!');
    setShowBookingModal(false);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onShowAuth={() => setShowAuthModal(true)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Book Your Perfect Journey
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find and book tickets for buses, trains, and flights across India. 
            Fast, reliable, and secure booking experience.
          </p>
        </div>

        {/* Search Form */}
        <div className="mb-12">
          <SearchForm onSearch={handleSearch} loading={searching} />
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {searching ? 'Searching...' : `${searchResults.length} Travel Options Found`}
              </h2>
              {searchResults.length > 0 && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>Sort by:</span>
                  <select className="border border-gray-300 rounded px-2 py-1 text-sm">
                    <option>Price (Low to High)</option>
                    <option>Duration</option>
                    <option>Departure Time</option>
                    <option>Rating</option>
                  </select>
                </div>
              )}
            </div>

            {searching ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-200 rounded"></div>
                        <div>
                          <div className="w-32 h-4 bg-gray-200 rounded mb-2"></div>
                          <div className="w-16 h-3 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                      <div className="w-20 h-8 bg-gray-200 rounded"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="w-full h-12 bg-gray-200 rounded"></div>
                      <div className="w-full h-12 bg-gray-200 rounded"></div>
                      <div className="w-full h-12 bg-gray-200 rounded"></div>
                    </div>
                    <div className="flex justify-between">
                      <div className="w-32 h-6 bg-gray-200 rounded"></div>
                      <div className="w-20 h-8 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="space-y-4">
                {searchResults.map((option) => (
                  <TravelOptionCard
                    key={option.id}
                    option={option}
                    onSelect={handleSelectOption}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🚫</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No travel options found
                </h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search criteria or check for different dates.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Welcome Section for Non-authenticated Users */}
        {!hasSearched && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl mb-4">🚌</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Bus Travel</h3>
              <p className="text-gray-600">
                Comfortable buses with modern amenities for intercity travel
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🚆</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Train Journey</h3>
              <p className="text-gray-600">
                Extensive railway network connecting major cities across India
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✈️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flight Booking</h3>
              <p className="text-gray-600">
                Quick and convenient air travel with major airline partners
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
      
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        option={selectedOption}
        onBookingComplete={handleBookingComplete}
      />
      
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;