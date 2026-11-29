import React, { useState, useEffect } from 'react';

const EMICitySection = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(3); // Start from center (Kolkata)

  // Static city data based on the HTML
  const cities = [
    { id: 1, name: 'Bangalore', slug: 'bangalore', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/bangalore.jpg', is_active: true },
    { id: 2, name: 'Mumbai', slug: 'mumbai', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/mumbai.jpg', is_active: true },
    { id: 3, name: 'Delhi', slug: 'delhi', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/delhi.jpg', is_active: true },
    { id: 4, name: 'Noida', slug: 'noida', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/noida.jpg', is_active: true },
    { id: 5, name: 'Gurgaon', slug: 'gurgaon', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/gurgaon.jpg', is_active: true },
    { id: 6, name: 'Chennai', slug: 'chennai', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/chennai.jpg', is_active: true },
    { id: 7, name: 'Hyderabad', slug: 'hyderabad', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/hyderabad.jpg', is_active: true },
    { id: 8, name: 'Pune', slug: 'pune', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/pune.jpg', is_active: true },
    { id: 9, name: 'Kolkata', slug: 'kolkata', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/kolkata.jpg', is_active: true },
    { id: 10, name: 'Ahmedabad', slug: 'ahmedabad', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/ahmedabad.jpg', is_active: true },
    { id: 11, name: 'Jaipur', slug: 'jaipur', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/jaipur.jpg', is_active: true },
    { id: 12, name: 'Surat', slug: 'surat', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/surat.jpg', is_active: true },
    { id: 13, name: 'Lucknow', slug: 'lucknow', image_url: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Citys/lucknow.jpg', is_active: true },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-slider effect for desktop - changes center city every 5 seconds
  useEffect(() => {
    if (isMobile) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const activeCities = cities.filter(c => c.is_active);
        return (prevIndex + 1) % activeCities.length;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isMobile]);

  const handleCityClick = (city) => {
    window.location.href = `/city/${city.slug}`;
  };

  const handlePrevCity = () => {
    const activeCities = cities.filter(c => c.is_active);
    setCurrentIndex((prev) => (prev === 0 ? activeCities.length - 1 : prev - 1));
  };

  const handleNextCity = () => {
    const activeCities = cities.filter(c => c.is_active);
    setCurrentIndex((prev) => (prev + 1) % activeCities.length);
  };

  const fontStyle = `
            .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `;

  const activeCities = cities.filter(c => c.is_active);

  // Get surrounding cities for desktop view
  const getSurroundingCities = () => {
    const total = activeCities.length;
    const prev1 = activeCities[(currentIndex - 1 + total) % total];
    const prev2 = activeCities[(currentIndex - 2 + total) % total];
    const next1 = activeCities[(currentIndex + 1) % total];
    const next2 = activeCities[(currentIndex + 2) % total];
    return { prev2, prev1, next1, next2 };
  };

  const { prev2, prev1, next1, next2 } = getSurroundingCities();
  const centerCity = activeCities[currentIndex];

  return (
    <>
      <style>{fontStyle}</style>
      <section className="w-full bg-white py-0 lg:py-5">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 px-4 py-10 sm:px-6 md:px-8 lg:px-12 xl:px-16">
            <h2 className="text-[20px] font-semibold md:text-[28px] md:text-center md:flex-1">
              We're available in your city
            </h2>
          </div>

          {/* Mobile View - Horizontal Scroll */}
          {isMobile ? (
            <div className="flex w-full justify-center pr-4">
              <div className="block md:hidden w-full overflow-x-auto scroll-smooth no-scrollbar px-4 snap-x snap-mandatory">
                <div className="flex gap-4">
                  {activeCities.map((city) => (
                    <div
                      key={city.id}
                      onClick={() => handleCityClick(city)}
                      className="relative h-60 w-[170px] shrink-0 overflow-hidden rounded-2xl snap-center cursor-pointer group"
                    >
                      <img
                        alt={city.name}
                        loading="lazy"
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                        src={city.image_url}
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/170x240?text=${city.name}`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-4 flex justify-center">
                        <p className="rounded-full px-4 py-1 text-[16px] font-semibold text-white shadow-md">
                          {city.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Desktop View - 3D Carousel with Auto-slide */
            <div className="hidden md:flex relative items-center justify-center gap-4 sm:gap-6 w-full">
              {/* Gradient Overlays */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 z-30 bg-gradient-to-r from-white via-white/30 to-transparent"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 z-30 bg-gradient-to-l from-white via-white/30 to-transparent"></div>

              {/* Second Left City */}
              {prev2 && (
                <div
                  onClick={() => handleCityClick(prev2)}
                  className="relative overflow-hidden rounded-3xl transition-all duration-300 h-70 w-50 sm:h-80 sm:w-55 md:w-150 md:h-[300px] opacity-100 scale-95 z-10 cursor-pointer hover:opacity-90"
                >
                  <img
                    alt={prev2.name}
                    loading="lazy"
                    className="object-cover w-full h-full"
                    src={prev2.image_url}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/300x400?text=${prev2.name}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-4 flex justify-center">
                    <p className="rounded-full px-6 py-2 font-semibold tracking-wide text-[16px] text-white">
                      {prev2.name}
                    </p>
                  </div>
                </div>
              )}

              {/* First Left City */}
              {prev1 && (
                <div
                  onClick={() => handleCityClick(prev1)}
                  className="relative overflow-hidden rounded-3xl transition-all duration-300 h-70 w-50 sm:h-80 sm:w-55 md:w-150 md:h-[300px] opacity-100 scale-95 z-10 cursor-pointer hover:opacity-90"
                >
                  <img
                    alt={prev1.name}
                    loading="lazy"
                    className="object-cover w-full h-full"
                    src={prev1.image_url}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/300x400?text=${prev1.name}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-4 flex justify-center">
                    <p className="rounded-full px-6 py-2 font-semibold tracking-wide text-[16px] text-white">
                      {prev1.name}
                    </p>
                  </div>
                </div>
              )}

              {/* Center City (Featured) */}
              {centerCity && (
                <div
                  className="relative overflow-hidden rounded-3xl transition-all duration-300 h-90 w-75 sm:h-100 sm:w-70 md:w-200 md:h-100 opacity-100 scale-100 shadow-sm z-20 cursor-default"
                >
                  <img
                    alt={centerCity.name}
                    loading="lazy"
                    className="object-cover w-full h-full"
                    src={centerCity.image_url}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/400x500?text=${centerCity.name}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/1 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-4 flex justify-center">
                    <p className="rounded-full px-6 py-2 font-semibold tracking-wide text-[18px] text-blue-600">
                      {centerCity.name}
                    </p>
                  </div>
                </div>
              )}

              {/* First Right City */}
              {next1 && (
                <div
                  onClick={() => handleCityClick(next1)}
                  className="relative overflow-hidden rounded-3xl transition-all duration-300 h-70 w-50 sm:h-80 sm:w-55 md:w-150 md:h-[300px] opacity-100 scale-95 z-10 cursor-pointer hover:opacity-90"
                >
                  <img
                    alt={next1.name}
                    loading="lazy"
                    className="object-cover w-full h-full"
                    src={next1.image_url}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/300x400?text=${next1.name}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-4 flex justify-center">
                    <p className="rounded-full px-6 py-2 font-semibold tracking-wide text-[16px] text-white">
                      {next1.name}
                    </p>
                  </div>
                </div>
              )}

              {/* Second Right City */}
              {next2 && (
                <div
                  onClick={() => handleCityClick(next2)}
                  className="relative overflow-hidden rounded-3xl transition-all duration-300 h-70 w-50 sm:h-80 sm:w-55 md:w-150 md:h-[300px] opacity-100 scale-95 z-10 cursor-pointer hover:opacity-90"
                >
                  <img
                    alt={next2.name}
                    loading="lazy"
                    className="object-cover w-full h-full"
                    src={next2.image_url}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/300x400?text=${next2.name}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-x-0 bottom-4 flex justify-center">
                    <p className="rounded-full px-6 py-2 font-semibold tracking-wide text-[16px] text-white">
                      {next2.name}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation Arrows for Desktop */}
          {!isMobile && (
            <>
              <button
                onClick={handlePrevCity}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all z-30 hover:scale-110 hidden md:block"
                aria-label="Previous city"
                style={{ marginLeft: '20px' }}
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNextCity}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all z-30 hover:scale-110 hidden md:block"
                aria-label="Next city"
                style={{ marginRight: '20px' }}
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default EMICitySection;