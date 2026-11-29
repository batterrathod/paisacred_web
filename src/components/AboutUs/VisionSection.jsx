import React from 'react';

const VisionSection = () => {
    const styles = {
        section: {
            position: 'relative',
            height: '531px',
            width: '100%',
            overflow: 'hidden',
            marginTop: '24px',
            marginBottom: '24px'
        },
        imageWrapper: {
            position: 'absolute',
            inset: 0
        },
        image: {
            objectFit: 'cover',
            width: '100%',
            height: '100%'
        },
        overlay: {
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.2)'
        },
        contentWrapper: {
            position: 'relative',
            zIndex: 10,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 16px'
        },
        card: {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(4.2px)',
            borderRadius: '16px',
            padding: '40px 24px',
            maxWidth: '358px',
            width: '100%',
            textAlign: 'center'
        },
        title: {
            fontSize: '22px',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: '16px'
        },
        description: {
            fontSize: '14px',
            color: '#f5f5f5',
            fontWeight: 500,
            lineHeight: 1.5
        }
    };

    return (
        <section style={styles.section}>
            <div style={styles.imageWrapper}>
                <img
                    alt="Vision Background"
                    loading="lazy"
                    style={styles.image}
                    src="https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/vision-bg.png"
                />
                <div style={styles.overlay}></div>
            </div>
            <div style={styles.contentWrapper}>
                <div style={styles.card}>
                    <h2 style={styles.title}>Our Vision</h2>
                    <p style={styles.description}>
                        To be the most impactful financial marketplace with Innovative Solutions, bringing Peace to Humankind.
                    </p>
                </div>
            </div>
            <style>{`
        @media (min-width: 640px) {
          .vision-section {
            height: 618px;
            margin-top: 48px;
            margin-bottom: 48px;
          }
          .vision-card {
            max-width: 876px;
            padding: 32px 48px;
            border-radius: 24px;
          }
          .vision-title {
            font-size: 24px;
            margin-bottom: 32px;
          }
          .vision-description {
            max-width: 630px;
            margin: 0 auto;
          }
        }
        @media (min-width: 1024px) {
          .vision-card {
            padding: 64px;
          }
          .vision-title {
            font-size: 28px;
          }
        }
      `}</style>
        </section>
    );
};

export default VisionSection;