import React from 'react';

const coreValues = [
    {
        title: "Dream Team",
        description: "At PaisaCred, the Dream Team isn't just a group of professionals it's a collective of passionate minds working together.",
        icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/CoreValues/icon-dream-team.svg",
        isPrimary: true
    },
    {
        title: "Solution-Focused",
        description: "With a Solution-Focused approach, we channel positivity, creativity, and collaboration to find the best outcomes.",
        icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/CoreValues/icon-solution-focused.svg",
        isPrimary: false
    },
    {
        title: "Honest Actions",
        description: "We believe in doing the right thing, even when it's not the easiest. Honest Actions guide every step we take with fairness, integrity, and transparency",
        icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/CoreValues/icon-honest-actions.svg",
        isPrimary: false
    },
    {
        title: "Customer First",
        description: "Our customers are at the heart of everything we do. From understanding their needs to crafting solutions that truly help.",
        icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/CoreValues/icon-customer-first.svg",
        isPrimary: false
    },
    {
        title: "Never Settle",
        description: "At PaisaCred, excellence is a continuous journey. Never Settle defines our drive to push boundaries, set higher standards, and constantly evolve.",
        icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/CoreValues/icon-never-settle.svg",
        isPrimary: false
    }
];

const CoreValues = () => {
    const styles = {
        section: {
            padding: '24px 16px'
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto'
        },
        title: {
            fontSize: '22px',
            fontWeight: 600,
            color: '#1a2c4e',
            textAlign: 'center',
            marginBottom: '24px'
        },
        slider: {
            overflowX: 'auto',
            overflowY: 'hidden',
            paddingBottom: '16px'
        },
        sliderContent: {
            display: 'flex',
            gap: '16px',
            width: 'max-content'
        },
        card: (isPrimary) => ({
            backgroundColor: isPrimary ? '#1450D2' : '#ffffff',
            border: isPrimary ? 'none' : '1px solid #a3caff',
            borderRadius: '16px',
            width: '297px',
            height: '269px',
            flexShrink: 0,
            padding: '24px',
            position: 'relative',
            overflow: 'hidden'
        }),
        iconWrapper: {
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '200px',
            height: '200px',
            opacity: 0.9
        },
        icon: {
            objectFit: 'contain',
            width: '100%',
            height: '100%'
        },
        cardTitle: (isPrimary) => ({
            fontSize: '16px',
            fontWeight: 'bold',
            color: isPrimary ? '#ffffff' : '#1a2c4e',
            marginBottom: '16px',
            position: 'relative',
            zIndex: 10
        }),
        cardDescription: (isPrimary) => ({
            fontSize: '14px',
            color: isPrimary ? '#d1d5db' : '#666666',
            position: 'relative',
            zIndex: 10,
            lineHeight: 1.5
        })
    };

    return (
        <section style={styles.section}>
            <div style={styles.container}>
                <h2 style={styles.title}>PaisaCred Core Values</h2>
                <div style={styles.slider} className="no-scrollbar">
                    <div style={styles.sliderContent}>
                        {coreValues.map((value, index) => (
                            <div key={index} style={styles.card(value.isPrimary)}>
                                <div style={styles.iconWrapper}>
                                    <img
                                        alt={value.title}
                                        loading="lazy"
                                        style={styles.icon}
                                        src={value.icon}
                                    />
                                </div>
                                <div>
                                    <h3 style={styles.cardTitle(value.isPrimary)}>{value.title}</h3>
                                    <p style={styles.cardDescription(value.isPrimary)}>{value.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @media (min-width: 640px) {
          .core-values-section {
            padding: 48px 24px;
          }
          .core-values-title {
            font-size: 24px;
            margin-bottom: 48px;
          }
          .core-values-card {
            width: 330px;
            padding: 32px;
          }
          .core-values-slider-content {
            gap: 24px;
          }
        }
        @media (min-width: 1024px) {
          .core-values-section {
            padding: 64px 80px;
          }
          .core-values-title {
            font-size: 28px;
          }
        }
      `}</style>
        </section>
    );
};

export default CoreValues;