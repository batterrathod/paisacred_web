import React, { useState, useRef, useEffect } from 'react';

interface Review {
  id: number;
  name: string;
  loanType: string;
  rating: number;
  review: string;
  image: string;
  display_order: number;
  is_active: boolean;
}

const ReviewSection = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoSliding, setIsAutoSliding] = useState(true);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollContainerRef = useRef(null);
  const autoSlideInterval = useRef(null);

  // Fetch reviews from MySQL database
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch('http://localhost/web/get_reviews.php');
        const data = await response.json();

        if (data.success && data.reviews) {
          setReviews(data.reviews);
        }
      } catch (error) {
        console.error('Error fetching reviews:', error);
        // Fallback data
        setReviews([
          { id: 1, name: 'Amol Dahake', loanType: 'Personal Loan', rating: 5, review: 'Excellent service, team has very good knowledge and understanding about the process and product. Very efficient team and good follow up for documentation, process of loan and disbursement. Best service in helping me find the best deal among multiple Banks & NBFCs. Whole Team was excellent and managed my case very well by fulfilling my whole requirement of maximum loan at best rate of interest. Really appreciate the efforts of team and training. These kind of staff make difference to organisation.', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173172692_blob', display_order: 1, is_active: true },
          { id: 2, name: 'Amit Khanna', loanType: 'Overdraft Loan', rating: 5, review: 'PaisaCred provided an excellent service for my overdraft loan. I was given a product where i just need to pay interest on the loan amount utilised and I can unlimited times pay back any amount at any time period digitally within 2mins without any charges and save my interest. It is so easy process and help me maintain emergency funds for myself without any worry for paying off the EMIs. The entire process was smooth, and the team guided me at every step with great professionalism.', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173182323_L.N._Kaushal.jpg', display_order: 2, is_active: true },
          { id: 3, name: 'Sunil', loanType: 'Loan Consolidation', rating: 5, review: 'Seamless Loan Consolidation and Excellent Support. I had an excellent experience with Loans Jagat. Team was incredibly helpful in explaining everything clearly, from gathering details of all my outstanding personal loans and credit cards to ensuring the calculations were accurate. With Loans Jagat, they consolidated all my loans and multiple credit cards into a single EMI, making my finances stress-free and much easier to manage. Now I just need to Pay Single EMI as against 8 EMIs earlier with no credit card dues anymore.', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173249730_blob', display_order: 3, is_active: true },
          { id: 4, name: 'Naresh V', loanType: 'Loan Consolidation', rating: 5, review: 'I had a fantastic experience with PaisaCred while seeking a loan consolidation. Team was incredibly helpful throughout the entire process. They guided me step-by-step, from handling the documentation to connecting me with the right loan provider. Their timely responses and regular updates made everything feel smooth and seamless. Even with a few existing obligations, I was surprised by how quickly I was able to get approved for the loan. I\'m truly grateful for their support and professionalism. Highly recommend their services!', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173279231_blob', display_order: 4, is_active: true },
          { id: 5, name: 'Salman', loanType: 'Personal Loan', rating: 5, review: 'My experience is amazing. The way Loan Jagat rep Mr. Nasrullah processed my case is fantastic. It was very comfortable to interact with him and he fulfilled all requirements related to Loan amount, tenure, rate of interest, foreclosure charges and processing fee. Loan Jagat is highly recommended by me. Thanks for wonderful service.', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173158529_blob', display_order: 5, is_active: true },
          { id: 6, name: 'Palavari Krishnaveni', loanType: 'Loan Consolidation', rating: 5, review: 'I was struggling to pay multiple emi to multiple lenders. I tried with every bank and NBFC none of them approved my application. Finally I reached Loanjagat team and the person who assisted me was Manisha sharma. Excellent service from the entire team. Special thanks to Manisha who has been amazing in her support and has always friendly, giving every bit of information required. Such a great experience. Fast processing and disbursement.', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173132490_blob', display_order: 6, is_active: true },
          { id: 7, name: 'Aditi Verma', loanType: 'Business Loan', rating: 5, review: 'I am Aditi, an owner of a fashion boutique in Khan Market who wanted to upscale my small scale business, so I came across the business loans offered by PaisaCred. I am truly grateful for their assistance guiding me through the whole process of availing a business loan. It helped me to get the best deal with the maximum loan amount at the lowest rate of interest and boosted my business numbers through the roof. Thank you, PaisaCred for being such a great help!', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173195889_blob', display_order: 7, is_active: true },
          { id: 8, name: 'Nur Haq', loanType: 'Loan Consolidation', rating: 5, review: 'I was looking for consolidating my multiple emis and got in touch with one of the representatives, namely Abhishek Tomar from loans jagat. He has helped to me through the entire process of documentation and approvals until the amount was disbursed and now I have just single emi and can handle my monthly expenses well.', image: 'https://loanjagat-appven.s3.ap-south-1.amazonaws.com/1776173260562_blob', display_order: 8, is_active: true },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Filter active reviews and sort by display order
  const activeReviews = reviews.filter(r => r.is_active).sort((a, b) => a.display_order - b.display_order);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-slide functionality for desktop
  useEffect(() => {
    if (isMobile || !isAutoSliding || activeReviews.length === 0) return;

    autoSlideInterval.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % activeReviews.length);
    }, 5000);

    return () => {
      if (autoSlideInterval.current) {
        clearInterval(autoSlideInterval.current);
      }
    };
  }, [isMobile, isAutoSliding, activeReviews.length]);

  const handlePrev = () => {
    setIsAutoSliding(false);
    setActiveIndex((prev) => (prev === 0 ? activeReviews.length - 1 : prev - 1));
    setTimeout(() => setIsAutoSliding(true), 10000);
  };

  const handleNext = () => {
    setIsAutoSliding(false);
    setActiveIndex((prev) => (prev + 1) % activeReviews.length);
    setTimeout(() => setIsAutoSliding(true), 10000);
  };

  const getCardStyle = (index) => {
    if (isMobile) return {};

    const diff = (index - activeIndex + activeReviews.length) % activeReviews.length;
    const totalCards = activeReviews.length;

    if (diff === 0) {
      return {
        transform: 'translate(-50%, -50%) scale(1)',
        zIndex: 30,
        opacity: 1,
        filter: 'blur(0px)',
        boxShadow: '0 0 32.5px 0 rgba(0, 112, 243, 0.2)',
        borderColor: 'rgba(0, 112, 243, 0.3)',
        transition: 'all 0.5s ease-in-out'
      };
    } else if (diff === 1) {
      return {
        transform: 'translate(calc(-50% + 180px), -50%) scale(0.85)',
        zIndex: 20,
        opacity: 0.6,
        filter: 'blur(1px)',
        boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
        transition: 'all 0.5s ease-in-out'
      };
    } else if (diff === totalCards - 1) {
      return {
        transform: 'translate(calc(-50% - 180px), -50%) scale(0.85)',
        zIndex: 20,
        opacity: 0.6,
        filter: 'blur(1px)',
        boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
        transition: 'all 0.5s ease-in-out'
      };
    } else {
      return {
        transform: 'translate(-50%, -50%) scale(0.7)',
        zIndex: 0,
        opacity: 0,
        pointerEvents: 'none',
        transition: 'all 0.5s ease-in-out'
      };
    }
  };

  const fontStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
    
    * {
      font-family: 'Montserrat', sans-serif;
    }
    
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .fade-in {
      animation: fadeIn 0.5s ease-out;
    }
  `;

  if (loading) {
    return (
      <div className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading reviews...</p>
        </div>
      </div>
    );
  }

  if (activeReviews.length === 0) {
    return null;
  }

  return (
    <>
      <style>{fontStyle}</style>
      <section className="py-12 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-white">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-10 lg:mb-12">
            <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800 mb-3">
              Real Reviews from Real Users
            </h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
              We asked some customers to share their experience and let us know what they feel
            </p>
          </div>

          {/* Reviews Carousel */}
          <div className="relative">
            {/* Mobile View - Horizontal Scroll */}
            {isMobile ? (
              <div className="lg:hidden">
                <div className="relative overflow-hidden">
                  <div
                    ref={scrollContainerRef}
                    className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 px-2"
                    style={{ scrollBehavior: 'smooth' }}
                  >
                    {activeReviews.map((review) => (
                      <article
                        key={review.id}
                        className="w-[85%] sm:w-[70%] shrink-0 snap-center rounded-xl bg-white p-5 border border-gray-200 flex flex-col shadow-md hover:shadow-lg transition-all duration-300 fade-in"
                      >
                        <div className="flex-1">
                          <div className="flex gap-1 mb-3">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-lg text-yellow-400">★</span>
                            ))}
                          </div>
                          <p className="text-sm leading-relaxed text-gray-600 line-clamp-5">
                            {review.review}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center gap-3 pt-3 border-t border-gray-100">
                          {review.image ? (
                            <img
                              src={review.image}
                              alt={review.name}
                              className="h-10 w-10 rounded-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=0A2E4D&color=fff`;
                              }}
                            />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-base">
                              {review.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{review.name}</p>
                            <p className="text-xs text-gray-500">{review.loanType}</p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Desktop View - 3D Carousel with Auto-slide (No Dots) */
              <div className="hidden lg:block relative min-h-[500px]">
                {/* Navigation Arrows */}
                <button
                  onClick={handlePrev}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-40 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all hover:scale-110"
                  aria-label="Previous review"
                >
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  onClick={handleNext}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-40 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all hover:scale-110"
                  aria-label="Next review"
                >
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Cards Container */}
                <div className="relative h-[480px] flex items-center justify-center">
                  {activeReviews.map((review, index) => {
                    const cardStyle = getCardStyle(index);
                    const isCenter = index === activeIndex;

                    return (
                      <article
                        key={review.id}
                        className="absolute left-1/2 top-1/2 w-[400px] max-w-[85vw] rounded-xl bg-white p-6 transition-all duration-500 flex flex-col shadow-xl"
                        style={{
                          transform: cardStyle.transform,
                          zIndex: cardStyle.zIndex,
                          opacity: cardStyle.opacity,
                          filter: cardStyle.filter,
                          boxShadow: cardStyle.boxShadow,
                          border: `1px solid ${cardStyle.borderColor || '#e5e7eb'}`,
                          pointerEvents: cardStyle.pointerEvents === 'none' ? 'none' : 'auto',
                          transition: cardStyle.transition
                        }}
                      >
                        {/* Quote Icon */}
                        <div className="absolute -top-3 -left-3 text-3xl text-blue-400 opacity-30">"</div>

                        <div className="flex-1">
                          {/* Rating Stars */}
                          <div className="flex gap-1 mb-4">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-lg text-yellow-400">★</span>
                            ))}
                          </div>

                          {/* Review Text */}
                          <p className="text-sm leading-relaxed text-gray-600 h-[180px] overflow-y-auto pr-2">
                            {review.review}
                          </p>
                        </div>

                        {/* User Info */}
                        <div className="mt-5 flex items-center gap-3 pt-4 border-t border-gray-100">
                          {review.image ? (
                            <img
                              src={review.image}
                              alt={review.name}
                              className={`h-11 w-11 rounded-full object-cover ${isCenter ? 'ring-2 ring-blue-500' : ''}`}
                              onError={(e) => {
                                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=0A2E4D&color=fff`;
                              }}
                            />
                          ) : (
                            <div className={`h-11 w-11 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-base ${isCenter ? 'ring-2 ring-blue-500' : ''}`}>
                              {review.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <p className={`font-semibold text-sm ${isCenter ? 'text-gray-800' : 'text-gray-700'}`}>
                              {review.name}
                            </p>
                            <p className="text-xs text-gray-500">{review.loanType}</p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Auto-slide Indicator */}
                {isAutoSliding && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-2">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span>Auto-sliding</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default ReviewSection;