import React from 'react';

const features = [
    {
        title: "Dedicated Loan in Charge",
        description: "We support our customers by aligning them with a dedicated relationship manager who ensures seamless execution of the loan and becomes a one-point contact during the entire course of your loan journey.",
        isPrimary: false
    },
    {
        title: "Expertise",
        description: "PaisaCred offers more than 15 years of loan management professionals along with a dedicated team of financial experts whose analysis helps one to decide the best options available in the market for a loan.",
        isPrimary: true
    },
    {
        title: "Diverse product line",
        description: "PaisaCred offers a complete portfolio of retail loan products. Our association with more than 40 banks and NBFCs gives us an edge to offer various products like personal loans, business loans, Loan Consolidation & dropline overdraft loans.",
        isPrimary: false
    },
    {
        title: "Paperless",
        description: "A technology-driven platform with advanced machine algorithms, helps you avoid the lengthy paperwork in the world of digitization.",
        isPrimary: true
    }
];

const WhyChooseUs = () => {
    const styles = {
        section: {
            backgroundColor: '#0A1A3A',
            padding: '24px 16px',
            position: 'relative',
            overflow: 'hidden'
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto'
        },
        grid: {
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
        },
        leftColumn: {
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
        },
        title: {
            fontSize: '22px',
            fontWeight: 'bold',
            color: '#f3f4f6'
        },
        titleSpan: {
            color: '#1450D2'
        },
        subtitle: {
            fontSize: '16px',
            color: '#e0e0e0'
        },
        applyButton: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: '2px solid #1450D2',
            borderRadius: '9999px',
            padding: '8px 16px',
            color: '#1450D2',
            width: 'fit-content',
            fontSize: '16px',
            fontWeight: 500,
            backgroundColor: 'transparent',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            gap: '16px'
        },
        mobileSlider: {
            overflowX: 'auto',
            overflowY: 'hidden',
            marginLeft: '-16px',
            marginRight: '-16px',
            paddingLeft: '16px',
            paddingRight: '16px'
        },
        mobileSliderContent: {
            display: 'flex',
            flexDirection: 'row',
            gap: '16px',
            width: 'max-content'
        },
        mobileCard: (isPrimary) => ({
            backgroundColor: isPrimary ? '#1450D2' : 'rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '16px',
            minHeight: '250px',
            flexShrink: 0,
            width: '303px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start'
        }),
        mobileCardTitle: (isPrimary) => ({
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#ffffff',
            marginBottom: '16px'
        }),
        mobileCardDescription: (isPrimary) => ({
            fontSize: '16px',
            color: isPrimary ? '#f3f4f6' : '#9ca3af',
            lineHeight: 1.5
        }),
        desktopContainer: {
            display: 'none'
        }
    };

    return (
        <section style={styles.section}>
            <img
                alt="Why Choose PaisaCred"
                loading="lazy"
                width="1300"
                height="1300"
                className="hidden md:block absolute left-0 -bottom-1/4 h-150 w-auto"
                src="https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/star.svg"
            />
            <div style={styles.container}>
                <div style={styles.grid}>
                    {/* Left Column */}
                    <div style={styles.leftColumn}>
                        <div>
                            <h2 style={styles.title}>
                                Why Choose <br style={{ display: 'none' }} className="hidden md:block" />
                                <span style={styles.titleSpan}> PaisaCred ?</span>
                            </h2>
                            <p style={styles.subtitle}>
                                The Smarter Way to Compare, Choose, and Save on Loans.
                            </p>
                        </div>
                        <a style={styles.applyButton} href="/apply-loan" className="apply-btn">
                            <span>Apply Now</span>
                            <img alt="Arrow" loading="lazy" width="32" height="32" style={{ width: '24px', height: '24px' }} src="https://d2gvxogasgbiss.cloudfront.net/com/images/blueArrow.svg" />
                        </a>
                    </div>

                    {/* Mobile Horizontal Scroll */}
                    <div style={styles.mobileSlider} className="lg:hidden">
                        <div style={styles.mobileSliderContent}>
                            {features.map((feature, index) => (
                                <div key={index} style={styles.mobileCard(feature.isPrimary)}>
                                    <div>
                                        <h3 style={styles.mobileCardTitle(feature.isPrimary)}>{feature.title}</h3>
                                        <p style={styles.mobileCardDescription(feature.isPrimary)}>{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Vertical Scroll */}
                    <div style={styles.desktopContainer} className="hidden lg:block">
                        <div className="desktop-features">
                            {features.map((feature, index) => (
                                <div key={index} className={`feature-card ${feature.isPrimary ? 'primary' : 'secondary'}`}>
                                    <div>
                                        <h3 className="feature-title">{feature.title}</h3>
                                        <p className="feature-description">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .apply-btn:hover {
          background-color: #1450D2;
          color: white;
        }
        .apply-btn:hover img {
          filter: brightness(0) invert(1);
        }
        @media (min-width: 640px) {
          .why-choose-section {
            padding: 48px 24px;
          }
          .why-choose-title {
            font-size: 24px;
          }
          .why-choose-subtitle {
            font-size: 18px;
          }
        }
        @media (min-width: 1024px) {
          .why-choose-section {
            padding: 40px 80px;
          }
          .why-choose-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 48px;
          }
          .lg\\:hidden {
            display: none !important;
          }
          .lg\\:block {
            display: block !important;
          }
          .hidden {
            display: none;
          }
          .desktop-features {
            position: relative;
            height: 600px;
            overflow-y: scroll;
            overflow-x: hidden;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .desktop-features::-webkit-scrollbar {
            display: none;
          }
          .feature-card {
            border-radius: 16px;
            padding: 50px;
            height: 250px;
            width: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            margin-bottom: 40px;
          }
          .feature-card.primary {
            background-color: #1450D2;
          }
          .feature-card.secondary {
            background-color: rgba(255, 255, 255, 0.05);
          }
          .feature-title {
            font-size: 18px;
            font-weight: bold;
            color: white;
            margin-bottom: 16px;
          }
          .feature-description {
            font-size: 16px;
            color: #9ca3af;
            line-height: 1.5;
          }
          .feature-card.primary .feature-description {
            color: #f3f4f6;
          }
          .why-choose-title {
            font-size: 28px;
          }
        }
        @media (min-width: 1280px) {
          .why-choose-section {
            padding: 40px 80px;
          }
        }
      `}</style>
        </section>
    );
};

export default WhyChooseUs;