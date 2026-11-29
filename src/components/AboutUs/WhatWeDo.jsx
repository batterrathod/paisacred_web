import React from 'react';

const WhatWeDo = () => {
    const styles = {
        section: {
            padding: '24px 16px',
            marginTop: '20px'
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto'
        },
        card: {
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '16px',
            padding: '16px'
        },
        flexContainer: {
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            alignItems: 'center'
        },
        imageWrapper: {
            position: 'relative',
            width: '100%',
            height: '213px',
            borderRadius: '8px',
            overflow: 'hidden',
            flexShrink: 0
        },
        image: {
            objectFit: 'cover',
            width: '100%',
            height: '100%'
        },
        contentWrapper: {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            justifyContent: 'center'
        },
        title: {
            fontSize: '22px',
            fontWeight: 600,
            color: '#333333',
            textAlign: 'center'
        },
        description: {
            fontSize: '14px',
            color: '#666666',
            fontWeight: 500,
            lineHeight: 1.6
        }
    };

    return (
        <section style={styles.section}>
            <div style={styles.container}>
                <div style={styles.card}>
                    <div style={styles.flexContainer}>
                        <div style={styles.imageWrapper}>
                            <img
                                alt="What we do"
                                loading="lazy"
                                style={styles.image}
                                src="https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/what-we-do.png"
                            />
                        </div>
                        <div style={styles.contentWrapper}>
                            <h2 style={styles.title}>What do we do?</h2>
                            <p style={styles.description}>
                                PaisaCred helps users compare, choose, and apply for loans from 20+ banks and NBFCs all in one place.
                                <br />
                                Our AI-driven platform compares interest rates, fees, and tenures to help customers find the best-fit loan with minimum hassle.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        @media (min-width: 640px) {
          .what-we-do-section {
            padding: 32px 24px;
            margin-top: 40px;
          }
          .what-we-do-card {
            padding: 24px;
          }
          .what-we-do-image {
            height: 400px;
          }
          .what-we-do-title {
            font-size: 24px;
          }
        }
        @media (min-width: 1024px) {
          .what-we-do-section {
            padding: 40px 80px;
            margin-top: 0;
          }
          .what-we-do-flex {
            flex-direction: row;
            gap: 61px;
          }
          .what-we-do-image {
            width: 589px;
            height: 400px;
          }
          .what-we-do-title {
            font-size: 28px;
            text-align: left;
          }
          .what-we-do-card {
            padding: 24px;
          }
        }
      `}</style>
        </section>
    );
};

export default WhatWeDo;