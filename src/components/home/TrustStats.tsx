import React, { useState, useEffect, useRef } from 'react';

interface Feature {
  id: number;
  iconSrc: string;
  title: string;
  description: string;
  display_order: number;
  is_active: boolean;
}

const WhyChoosePaisaCred: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedPositionRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fetch features from MySQL database
  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const response = await fetch('http://localhost/web/get_features.php');
        const data = await response.json();

        if (data.success && data.features) {
          setFeatures(data.features);
        }
      } catch (error) {
        console.error('Error fetching features:', error);
        // Fallback data
        setFeatures([
          { id: 1, iconSrc: "https://www.PaisaCred.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FLIR.8ce5a7c8.webp&w=1920&q=75", title: "Fast Disbursal", description: "Money in your account in as little as 5 minutes", display_order: 1, is_active: true },
          { id: 2, iconSrc: "https://cdn-icons-png.flaticon.com/512/4250/4250455.png", title: "100% Digital", description: "No paperwork. No branch visits", display_order: 2, is_active: true },
          { id: 3, iconSrc: "https://cdn-icons-png.flaticon.com/512/2997/2997910.png", title: "Minimal Documentation", description: "Just basic KYC to get started", display_order: 3, is_active: true },
          { id: 4, iconSrc: "https://cdn-icons-png.flaticon.com/512/3082/3082031.png", title: "Flexible Repayment", description: "Choose a tenure from 6 to 60 months", display_order: 4, is_active: true },
          { id: 5, iconSrc: "https://cdn-icons-png.flaticon.com/512/190/190411.png", title: "Instant Approval", description: "Loan Approval in minutes", display_order: 5, is_active: true },
          { id: 6, iconSrc: "https://cdn-icons-png.flaticon.com/512/2331/2331966.png", title: "Transparent Pricing", description: "Interest rates starting from 1% per month", display_order: 6, is_active: true },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatures();
  }, []);

  // Filter active features and sort by display order
  const activeFeatures = features.filter(f => f.is_active).sort((a, b) => a.display_order - b.display_order);

  // Duplicate features for infinite loop effect
  const infiniteFeatures = [...activeFeatures, ...activeFeatures, ...activeFeatures];

  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (mobile) {
        setSlidesToShow(2);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Get card width including gap
  const getCardWidth = () => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      return containerWidth / slidesToShow;
    }
    return 296;
  };

  // Animation function for infinite smooth scroll
  const animate = (timestamp: number) => {
    if (isHovered) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }

    if (!startTimeRef.current) {
      startTimeRef.current = timestamp;
    }

    const elapsed = timestamp - startTimeRef.current;
    const speed = 50;
    let newPosition = pausedPositionRef.current + (elapsed * speed) / 1000;

    if (newPosition >= (activeFeatures.length * getCardWidth())) {
      newPosition = newPosition - (activeFeatures.length * getCardWidth());
      pausedPositionRef.current = newPosition;
      startTimeRef.current = timestamp;
    }

    setCurrentPosition(newPosition);
    animationRef.current = requestAnimationFrame(animate);
  };

  // Start/stop animation
  useEffect(() => {
    if (isMobile || activeFeatures.length === 0) return;

    startTimeRef.current = 0;
    pausedPositionRef.current = currentPosition;
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isMobile, isHovered, activeFeatures.length, slidesToShow]);

  const fontStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
    
    * {
      font-family: 'Montserrat', sans-serif;
    }
  `;

  if (loading) {
    return (
      <div className="w-full min-h-[476px] flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading features...</p>
        </div>
      </div>
    );
  }

  if (activeFeatures.length === 0) {
    return null;
  }

  // Mobile view: 2-column grid layout
  if (isMobile) {
    return (
      <>
        <style>{fontStyle}</style>
        <div
          className="w-full"
          style={{
            width: '100%',
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '30px 16px 48px',
            background: '#FFFFFF'
          }}
        >
          {/* Header Section */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '0px 0px 32px',
              width: '100%',
              flex: 'none',
              order: 0,
              flexGrow: 0
            }}
          >
            <h2
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontStyle: 'normal',
                fontWeight: 600,
                fontSize: '24px',
                lineHeight: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: '#1a2c4e',
                margin: 0,
                flexWrap: 'wrap',
                letterSpacing: '-0.5px'
              }}
            >
              Why Choose <span style={{ fontWeight: 600, marginLeft: '8px', color: '#053cc9' }}>PaisaCred?</span>
            </h2>
            <p
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '14px',
                color: '#6b7280',
                marginTop: '12px',
                textAlign: 'center'
              }}
            >
              Experience the future of digital lending with PaisaCred
            </p>
          </div>

          {/* 2-Column Grid Layout for Mobile */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px',
              width: '100%',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            {activeFeatures.map((feature) => (
              <div
                key={feature.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '20px 16px',
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F5FF 100%)',
                  borderRadius: '16px',
                  textAlign: 'center',
                  border: '1px solid rgba(0, 112, 243, 0.1)'
                }}
              >
                <img
                  src={feature.iconSrc}
                  alt={feature.title}
                  style={{
                    width: '60px',
                    height: '60px',
                    objectFit: 'contain',
                    marginBottom: '16px'
                  }}
                  onError={(e) => {
                    e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/190/190411.png';
                  }}
                />

                <h3
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    lineHeight: '22px',
                    color: '#1a2c4e',
                    margin: '0 0 8px 0',
                    textAlign: 'center'
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '18px',
                    color: '#6b7280',
                    margin: 0,
                    textAlign: 'center'
                  }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  // Desktop view: Infinite smooth auto-sliding carousel
  const cardWidth = getCardWidth();
  const totalWidth = infiniteFeatures.length * cardWidth;

  return (
    <>
      <style>{fontStyle}</style>
      <div
        className="w-full"
        style={{
          width: '100%',
          minHeight: '476px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '60px 0px 80px',
          flex: 'none',
          order: 0,
          alignSelf: 'stretch',
          flexGrow: 1,
          background: '#FFFFFF'
        }}
      >
        {/* Header Section */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '0px 0px 48px',
            width: '100%',
            flex: 'none',
            order: 0,
            flexGrow: 0
          }}
        >
          <h2
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontStyle: 'normal',
              fontWeight: 600,
              fontSize: '28px',
              lineHeight: '38px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              color: '#1a2c4e',
              margin: 0,
              letterSpacing: '-0.5px'
            }}
          >
            Why Choose <span style={{ fontWeight: 600, marginLeft: '8px', color: '#053cc9' }}>PaisaCred?</span>
          </h2>
          <p
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '16px',
              color: '#6b7280',
              marginTop: '16px',
              textAlign: 'center'
            }}
          >
            Experience the future of digital lending with PaisaCred's innovative features
          </p>
        </div>

        {/* Infinite Slider Container - Desktop Full Width */}
        <div
          ref={containerRef}
          style={{
            width: '100%',
            height: '238px',
            flex: 'none',
            order: 1,
            alignSelf: 'center',
            flexGrow: 0,
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Slides Row with Infinite Animation */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-start',
              padding: '0px',
              width: `${totalWidth}px`,
              height: '238px',
              transform: `translateX(-${currentPosition}px)`,
              transition: isHovered ? 'none' : 'transform 0.05s linear'
            }}
          >
            {infiniteFeatures.map((feature, idx) => (
              <div
                key={`${feature.id}-${idx}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  padding: '0px 16px 0px 0px',
                  width: `${cardWidth}px`,
                  minWidth: `${cardWidth}px`,
                  height: '238px',
                  flex: 'none',
                  order: idx,
                  flexGrow: 0
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '24px',
                    width: `${cardWidth - 16}px`,
                    minWidth: `${cardWidth - 16}px`,
                    height: '238px',
                    background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F5FF 100%)',
                    borderRadius: '16px',
                    border: '1px solid rgba(0, 112, 243, 0.1)',
                    flex: 'none',
                    order: 0,
                    flexGrow: 0
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      padding: '0px',
                      width: '100%',
                      height: '190px',
                      flex: 'none',
                      order: 0,
                      alignSelf: 'stretch',
                      flexGrow: 1
                    }}
                  >
                    {/* Icon Section */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        padding: '0px 0px 40px',
                        width: '69px',
                        height: '109px',
                        flex: 'none',
                        order: 0,
                        flexGrow: 0
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                          padding: '0px',
                          width: '69px',
                          height: '69px',
                          flex: 'none',
                          order: 0,
                          flexGrow: 0
                        }}
                      >
                        <img
                          src={feature.iconSrc}
                          alt={feature.title}
                          style={{
                            width: '69px',
                            height: '69px',
                            objectFit: 'contain',
                            flex: 'none',
                            order: 0,
                            alignSelf: 'stretch',
                            flexGrow: 1
                          }}
                          onError={(e) => {
                            e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/190/190411.png';
                          }}
                        />
                      </div>
                    </div>

                    {/* Title Section */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        padding: '0px 0px 5px',
                        width: '100%',
                        height: '33px',
                        flex: 'none',
                        order: 1,
                        alignSelf: 'stretch',
                        flexGrow: 0
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          padding: '0px',
                          width: '100%',
                          height: '28px',
                          flex: 'none',
                          order: 0,
                          alignSelf: 'stretch',
                          flexGrow: 0
                        }}
                      >
                        <h3
                          style={{
                            width: '100%',
                            height: '28px',
                            fontFamily: 'Montserrat, sans-serif',
                            fontStyle: 'normal',
                            fontWeight: 700,
                            fontSize: '20px',
                            lineHeight: '28px',
                            display: 'flex',
                            alignItems: 'center',
                            color: '#1a2c4e',
                            flex: 'none',
                            order: 0,
                            alignSelf: 'stretch',
                            flexGrow: 0,
                            margin: 0
                          }}
                        >
                          {feature.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description Section */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        padding: '0px',
                        width: '100%',
                        height: '48px',
                        flex: 'none',
                        order: 2,
                        alignSelf: 'stretch',
                        flexGrow: 0
                      }}
                    >
                      <p
                        style={{
                          width: '100%',
                          height: '48px',
                          fontFamily: 'Montserrat, sans-serif',
                          fontStyle: 'normal',
                          fontWeight: 400,
                          fontSize: '14px',
                          lineHeight: '20px',
                          display: 'flex',
                          alignItems: 'center',
                          color: '#6b7280',
                          flex: 'none',
                          order: 0,
                          alignSelf: 'stretch',
                          flexGrow: 0,
                          margin: 0
                        }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyChoosePaisaCred;