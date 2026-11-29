import React from 'react';

const CTASection = () => {
    const styles = {
        section: {
            padding: '24px 16px',
            paddingTop: '24px'
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto'
        },
        ctaWrapper: {
            background: 'linear-gradient(to right, rgba(20, 80, 210, 0.7), #1450D2, #1450D2)',
            borderRadius: '16px',
            position: 'relative',
            overflow: 'hidden',
            height: '145px',
            display: 'flex',
            alignItems: 'center'
        },
        decorativeImage: {
            position: 'absolute',
            left: '-280px',
            top: '32px',
            width: '851px',
            height: '725px'
        },
        decorativeImg: {
            objectFit: 'contain',
            width: '100%',
            height: '100%'
        },
        contentWrapper: {
            position: 'relative',
            zIndex: 10,
            width: '100%'
        },
        flexContainer: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            maxWidth: '1093px',
            margin: '0 auto',
            padding: '0 16px'
        },
        title: {
            fontSize: '18px',
            fontWeight: 600,
            color: '#ffffff',
            lineHeight: 1.3,
            textAlign: 'center'
        },
        button: {
            backgroundColor: '#ffffff',
            borderRadius: '9999px',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            color: '#1450D2',
            fontSize: '12px',
            fontWeight: 500,
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap',
            width: 'fit-content',
            textDecoration: 'none'
        },
        arrowIcon: {
            width: '24px',
            height: '24px'
        }
    };

    return (
        <section style={styles.section}>
            <div style={styles.container}>
                <div style={styles.ctaWrapper}>
                    <div style={styles.decorativeImage}>
                        <img
                            alt="Decorative"
                            loading="lazy"
                            style={styles.decorativeImg}
                            src="https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/cta-ellipse.svg"
                        />
                    </div>
                    <div style={styles.contentWrapper}>
                        <div style={styles.flexContainer}>
                            <div>
                                <h2 style={styles.title}>
                                    Have questions? <br className="hidden lg:block" />
                                    <span style={{ display: 'block' }} className="lg:inline">We're here to help you at every step</span>
                                </h2>
                            </div>
                            <a style={styles.button} href="/contact-us" className="cta-btn">
                                <span>Contact Us</span>
                                <img
                                    alt="Arrow"
                                    loading="lazy"
                                    width="32"
                                    height="32"
                                    style={styles.arrowIcon}
                                    src="https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/arrow-white.svg"
                                    className="cta-arrow"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .cta-btn:hover {
          background-color: #f3f4f6;
        }
        .cta-arrow {
          transition: transform 0.2s ease;
        }
        .cta-btn:hover .cta-arrow {
          transform: translateX(4px);
        }
        @media (min-width: 640px) {
          .cta-section {
            padding: 32px 24px;
            padding-top: 32px;
          }
          .cta-wrapper {
            height: 150px;
            border-radius: 24px;
          }
          .cta-title {
            font-size: 20px;
          }
          .cta-button {
            padding: 12px 20px;
            font-size: 16px;
          }
          .cta-arrow-icon {
            width: 28px;
            height: 28px;
          }
        }
        @media (min-width: 768px) {
          .cta-flex {
            flex-direction: row;
            gap: 32px;
          }
          .cta-title br {
            display: none;
          }
          .cta-title span {
            display: inline;
          }
        }
        @media (min-width: 1024px) {
          .cta-section {
            padding: 40px 80px;
            padding-top: 40px;
          }
          .cta-wrapper {
            border-radius: 32px;
          }
          .cta-title {
            font-size: 24px;
          }
          .cta-button {
            padding: 12px 14px;
            font-size: 18px;
          }
          .hidden {
            display: none;
          }
          .lg\\:inline {
            display: inline;
          }
          .lg\\:block {
            display: block;
          }
        }
      `}</style>
        </section>
    );
};

export default CTASection;