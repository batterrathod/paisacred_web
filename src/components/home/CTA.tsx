import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CTASection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  const slides = [
    {
      id: 1,
      title: "Get Personal Loan",
      subtitle: "Instant Approval",
      description: "Get funds up to ₹50 Lakhs with minimal documentation",
      buttonText: "Apply Now",
      buttonLink: "/apply-now",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800",
      bgColor: "from-blue-600 to-indigo-700",
      offer: "Starting @9.99% p.a."
    },
    {
      id: 2,
      title: "Loan Consolidation",
      subtitle: "Simplify Your Finances",
      description: "Merge all your loans into one easy EMI. Save up to 50% on EMIs",
      buttonText: "Consolidate Now",
      buttonLink: "/loan-consolidation",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800",
      bgColor: "from-green-600 to-teal-700",
      offer: "Save up to 50%"
    },
    {
      id: 3,
      title: "Business Loan",
      subtitle: "Grow Your Business",
      description: "Get working capital up to ₹5 Crores for business expansion",
      buttonText: "Apply Now",
      buttonLink: "/business-loan",
      image: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=800",
      bgColor: "from-purple-600 to-pink-700",
      offer: "Starting @11.99% p.a."
    },
    {
      id: 4,
      title: "Credit Card",
      subtitle: "Rewards & Benefits",
      description: "Get best credit cards with exclusive rewards and lounge access",
      buttonText: "Explore Cards",
      buttonLink: "/credit-cards",
      image: "https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=800",
      bgColor: "from-orange-600 to-red-700",
      offer: "Up to 5% Cashback"
    },
    {
      id: 5,
      title: "Digital Gold",
      subtitle: "Invest in 24K Gold",
      description: "Start investing in pure digital gold from as low as ₹10",
      buttonText: "Invest Now",
      buttonLink: "/digital-gold",
      image: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=800",
      bgColor: "from-yellow-600 to-amber-700",
      offer: "100% Secure"
    }
  ];

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const handlePrevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleNextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleDotClick = (index) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleImageClick = (slide) => {
    setSelectedImage(slide);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const fontStyle = `
            @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    .slide-animation {
      animation: slideIn 0.5s ease-out;
    }
  `;

  return (
    <>
      <style>{fontStyle}</style>
      <section className="relative w-full overflow-hidden py-12 md:py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
              Ready to Take Control of Your Finances?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Choose from our wide range of financial products and get instant approval
            </p>
          </div>

          {/* Main CTA Slider */}
          <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl overflow-hidden shadow-2xl">
            {/* Slider Container */}
            <div className="relative h-[500px] md:h-[550px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0">
                    <img
                      src={slides[currentSlide].image}
                      alt={slides[currentSlide].title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].bgColor} opacity-90`}></div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-center px-6 md:px-12 lg:px-16 text-white">
                    <div className="max-w-2xl">
                      {/* Offer Badge */}
                      <div className="inline-block bg-white/20 backdrop-blur-md rounded-full px-4 py-2 mb-4">
                        <span className="text-sm font-semibold">{slides[currentSlide].offer}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
                        {slides[currentSlide].title}
                      </h3>

                      {/* Subtitle */}
                      <p className="text-lg md:text-xl text-white/90 mb-4">
                        {slides[currentSlide].subtitle}
                      </p>

                      {/* Description */}
                      <p className="text-white/80 mb-8 max-w-lg">
                        {slides[currentSlide].description}
                      </p>

                      {/* CTA Button */}
                      <a
                        href={slides[currentSlide].buttonLink}
                        className="inline-flex items-center gap-2 bg-white text-gray-800 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                      >
                        {slides[currentSlide].buttonText}
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Clickable Image Preview */}
                  <div
                    onClick={() => handleImageClick(slides[currentSlide])}
                    className="absolute bottom-6 right-6 cursor-pointer group"
                  >
                    <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-lg overflow-hidden shadow-lg border-2 border-white/50 group-hover:border-white transition-all duration-300 group-hover:scale-105">
                      <img
                        src={slides[currentSlide].image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/40 transition-all duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/40 transition-all duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Thumbnail Gallery */}
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentSlide(index);
                  setTimeout(() => setIsAutoPlaying(true), 10000);
                }}
                className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${index === currentSlide ? 'ring-4 ring-blue-500 scale-105' : 'opacity-70 hover:opacity-100'
                  }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="text-white text-xs font-semibold text-center px-1">
                    {slide.title.split(' ')[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-md rounded-full p-2 hover:bg-white/40 transition"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto"
                />
                <div className="p-6 bg-white">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedImage.title}</h3>
                  <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                  <a
                    href={selectedImage.buttonLink}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
                  >
                    {selectedImage.buttonText}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Auto-slide Indicator */}
        {isAutoPlaying && (
          <div className="text-center mt-4">
            <div className="inline-flex items-center gap-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span>Auto-sliding</span>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default CTASection;