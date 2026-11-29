import React, { useState, useEffect } from 'react';

const ImpactPartnersSection = () => {
    const [stats, setStats] = useState([]);
    const [bankLogos, setBankLogos] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch data from MySQL database
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost/web/get_impact_data.php');
                const data = await response.json();

                if (data.success) {
                    if (data.stats) {
                        setStats(data.stats);
                    }
                    if (data.bank_logos) {
                        setBankLogos(data.bank_logos);
                    }
                }
            } catch (error) {
                console.error('Error fetching impact data:', error);
                // Fallback data
                setStats([
                    { id: 1, value: '10 Lac+', label: 'Customers Served', display_order: 1, is_active: true },
                    { id: 2, value: '2000 Cr+', label: 'Loans Disbursed', display_order: 2, is_active: true },
                    { id: 3, value: '10,000+', label: 'Pincodes Serving', display_order: 3, is_active: true },
                    { id: 4, value: '20+', label: 'Banking Partners', display_order: 4, is_active: true },
                ]);
                setBankLogos([
                    { id: 1, name: 'AXIS FINANCE', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/AXISFINANCE.svg', display_order: 1, is_active: true },
                    { id: 2, name: 'IDFC FIRST Bank', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/IDFC.svg', display_order: 2, is_active: true },
                    { id: 3, name: 'Bajaj Finserv', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/BAJAJFINSERV.svg', display_order: 3, is_active: true },
                    { id: 4, name: 'YES Bank', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/YESBANK.svg', display_order: 4, is_active: true },
                    { id: 5, name: 'TATA Capital', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/TATA.svg', display_order: 5, is_active: true },
                    { id: 6, name: 'L&T Finance', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/L&T.svg', display_order: 6, is_active: true },
                    { id: 7, name: 'Credit Saison', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/CREDITSAISON.svg', display_order: 7, is_active: true },
                    { id: 8, name: 'Shriram', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/SHRIRAM.svg', display_order: 8, is_active: true },
                    { id: 9, name: 'SMFG', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/SMFG.svg', display_order: 9, is_active: true },
                    { id: 10, name: 'Kotak Mahindra Bank', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/KOTAK_BANK.svg', display_order: 10, is_active: true },
                    { id: 11, name: 'ICICI Bank', src: 'https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Banks/ICICI.png', display_order: 11, is_active: true },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Filter active stats and sort by display order
    const activeStats = stats.filter(s => s.is_active).sort((a, b) => a.display_order - b.display_order);

    // Filter active bank logos and sort by display order
    const activeBankLogos = bankLogos.filter(b => b.is_active).sort((a, b) => a.display_order - b.display_order);

    // Duplicate logos 4 times for seamless infinite scroll
    const allLogos = [...activeBankLogos, ...activeBankLogos, ...activeBankLogos, ...activeBankLogos];

    const fontStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: 'Montserrat', sans-serif;
    }
    
    @keyframes marquee-scroll {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-25%);
      }
    }
  `;

    if (loading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center bg-white">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading impact data...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <style>{fontStyle}</style>

            <div className="impact-partners-wrapper">
                {/* Stats Section */}
                <div className="stats-container">
                    <h2 className="section-title">
                        Our Impact &amp; Banking Partners
                    </h2>

                    <div className="stats-card">
                        <div className="stats-grid">
                            {activeStats.map((stat) => (
                                <div key={stat.id} className="stat-item">
                                    <div className="stat-value">{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Banking Partners Marquee */}
                <div className="marquee-wrapper">
                    <div className="marquee-gradient-left"></div>
                    <div className="marquee-gradient-right"></div>

                    <div className="marquee-container">
                        <div className="marquee-content">
                            {allLogos.map((bank, index) => (
                                <img
                                    key={`${bank.id}-${index}`}
                                    src={bank.src}
                                    alt={bank.name}
                                    className="partner-logo"
                                    onError={(e) => {
                                        e.currentTarget.src = 'https://via.placeholder.com/100x40?text=' + bank.name;
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        /* Wrapper Styles */
        .impact-partners-wrapper {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 60px 24px;
          background: #ffffff;
        }

        /* Stats Container */
        .stats-container {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .section-title {
          font-size: 28px;
          font-weight: 600;
          color: #1a2c4e;
          margin-bottom: 48px;
          letter-spacing: -0.5px;
        }

        /* Stats Card */
        .stats-card {
          width: 100%;
          background: #ffffff;
          border-radius: 32px;
          border: 1px solid rgba(0, 112, 243, 0.15);
          padding: 48px 32px;
          margin-bottom: 48px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
        }

        /* Stats Grid - Desktop: 4 columns, Mobile: 2 columns */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .stat-value {
          font-size: 36px;
          font-weight: 700;
          color: #053cc9;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .stat-label {
          font-size: 16px;
          color: #6b7280;
          font-weight: 500;
        }

        /* Marquee Styles */
        .marquee-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #f8fafc;
          border-radius: 20px;
          padding: 40px 0;
          margin-top: 20px;
        }

        .marquee-gradient-left {
          position: absolute;
          left: 0;
          top: 0;
          z-index: 10;
          height: 100%;
          width: 120px;
          background: linear-gradient(to right, #f8fafc, rgba(248, 250, 252, 0.8), transparent);
          pointer-events: none;
        }

        .marquee-gradient-right {
          position: absolute;
          right: 0;
          top: 0;
          z-index: 10;
          height: 100%;
          width: 120px;
          background: linear-gradient(to left, #f8fafc, rgba(248, 250, 252, 0.8), transparent);
          pointer-events: none;
        }

        .marquee-container {
          display: flex;
          width: max-content;
        }

        .marquee-content {
          display: flex;
          align-items: center;
          gap: 56px;
          animation: marquee-scroll 80s linear infinite;
        }

        .partner-logo {
          flex-shrink: 0;
          height: 44px;
          width: auto;
          object-fit: contain;
          opacity: 0.7;
          transition: all 0.3s ease;
        }

        .partner-logo:hover {
          opacity: 1;
          transform: scale(1.05);
        }

        /* Mobile Responsive */
        @media (max-width: 1024px) {
          .impact-partners-wrapper {
            padding: 50px 20px;
          }

          .stats-card {
            padding: 40px 24px;
          }

          .stat-value {
            font-size: 32px;
          }
        }

        @media (max-width: 768px) {
          .impact-partners-wrapper {
            padding: 40px 16px;
          }

          .section-title {
            font-size: 24px;
            margin-bottom: 36px;
          }

          .stats-card {
            padding: 32px 20px;
            border-radius: 24px;
            margin-bottom: 36px;
          }

          /* Mobile: 2x2 Grid */
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px 24px;
          }

          .stat-value {
            font-size: 28px;
            margin-bottom: 8px;
          }

          .stat-label {
            font-size: 14px;
          }

          .marquee-wrapper {
            padding: 30px 0;
            border-radius: 16px;
          }

          .marquee-content {
            gap: 40px;
            animation-duration: 60s;
          }

          .partner-logo {
            height: 36px;
          }

          .marquee-gradient-left,
          .marquee-gradient-right {
            width: 80px;
          }
        }

        @media (max-width: 640px) {
          .stats-grid {
            gap: 28px 20px;
          }

          .stat-value {
            font-size: 24px;
          }

          .stat-label {
            font-size: 13px;
          }

          .marquee-content {
            gap: 32px;
            animation-duration: 50s;
          }

          .partner-logo {
            height: 30px;
          }

          .marquee-gradient-left,
          .marquee-gradient-right {
            width: 60px;
          }
        }

        @media (max-width: 480px) {
          .impact-partners-wrapper {
            padding: 30px 12px;
          }

          .section-title {
            font-size: 20px;
            margin-bottom: 28px;
          }

          .stats-card {
            padding: 24px 16px;
            margin-bottom: 28px;
          }

          .stats-grid {
            gap: 24px 16px;
          }

          .stat-value {
            font-size: 22px;
          }

          .stat-label {
            font-size: 12px;
          }

          .marquee-wrapper {
            padding: 24px 0;
          }

          .marquee-content {
            gap: 24px;
            animation-duration: 40s;
          }

          .partner-logo {
            height: 26px;
          }

          .marquee-gradient-left,
          .marquee-gradient-right {
            width: 50px;
          }
        }

        /* Hover pause for marquee */
        .marquee-wrapper:hover .marquee-content {
          animation-play-state: paused;
        }

        /* Desktop gradient text effect */
        @media (min-width: 1024px) {
          .stat-value {
            background: linear-gradient(135deg, #053cc9 0%, #3b82f6 50%, #053cc9 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .stats-card {
            border: none;
            padding: 0;
            background: transparent;
            box-shadow: none;
          }

          .marquee-wrapper {
            background: transparent;
          }

          .marquee-gradient-left {
            background: linear-gradient(to right, #ffffff, rgba(255, 255, 255, 0.8), transparent);
          }

          .marquee-gradient-right {
            background: linear-gradient(to left, #ffffff, rgba(255, 255, 255, 0.8), transparent);
          }
        }
      `}</style>
        </>
    );
};

export default ImpactPartnersSection;