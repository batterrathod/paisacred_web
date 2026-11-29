import React, { useState, useEffect } from 'react';

interface HeroData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  button_text: string;
  button_link: string;
  badge_text: string;
  bottom_title: string;
  bottom_image: string;
  background_image?: string;
  is_active: boolean;
}

const HeroSection: React.FC = () => {
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);

  const closeBanner = () => {
    setIsBannerVisible(false);
  };

  // Fetch hero data from MySQL database
  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const response = await fetch('http://localhost/web/get_hero_data.php');
        const data = await response.json();

        if (data.success && data.hero) {
          setHeroData(data.hero);
        }
      } catch (error) {
        console.error('Error fetching hero data:', error);
        // Fallback data
        setHeroData({
          id: 1,
          title: 'All Your Loans, One Simple Solution',
          subtitle: 'Simplify your finances',
          description: 'Simplify your finances by merging all your loans into one easy EMI smarter, faster, and stress-free!',
          button_text: 'Make Single EMI',
          button_link: '/personal-loan',
          badge_text: 'India\'s Leading Platform',
          bottom_title: 'All EMIs Settled',
          bottom_image: 'https://suryoday.bank.in/cms/uploads/Home_Loan_8b35f56123.png',
          is_active: true
        });
      } finally {
        setLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  const fontStyle = `
    @keyframes scroll-left-to-right {
      0% { transform: translateX(-50%); }
      100% { transform: translateX(0); }
    }
  `;

  if (loading) {
    return (
      <div className="flex min-h-[600px] items-center justify-center bg-gradient-to-r from-gray-900 to-blue-900">
        <div className="text-center text-white">
          <div className="mx-auto mb-4 h-16 w-16 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{fontStyle}</style>
      <section className="relative flex min-h-[640px] flex-col overflow-hidden bg-[#053cc9] md:min-h-[700px]">
        {/* Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/40 to-black/80" />

        {/* Animated Scrolling Banner Background */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-12 z-20 overflow-hidden lg:-bottom-[70px]">
          <div className="flex h-[300px] w-max animate-[scroll-left-to-right_30s_linear_infinite] md:h-[400px]">
            {[0, 1].map((i) => (
              <img
                key={i}
                alt=""
                className="h-full w-auto max-w-none shrink-0"
                src="https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/mainBanner2.svg"
              />
            ))}
          </div>
        </div>

        {/* Top Banner Bar (desktop) */}
        {isBannerVisible && (
          <div className="relative z-40 hidden w-full border-b border-white/20 text-white lg:block">
            <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-3">
              <div className="flex flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm">
                <span className="font-semibold">Get the Right Loan at the Best Rate</span>
                <span aria-hidden="true">⚡</span>
                <span>✔ Fully Digital Process</span>
                <span>✔ Loans up to ₹99 Lacs</span>
                <span>✔ Lowest Interest Rates</span>
                <a href="/personal-loan" className="whitespace-nowrap font-medium text-amber-400 underline underline-offset-2 hover:opacity-80">
                  Get Offer
                </a>
              </div>
              <button
                type="button"
                onClick={closeBanner}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-gray-400 hover:bg-white/10 hover:text-white"
                aria-label="Close banner"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Main Hero Content */}
        <div className="relative z-30 mx-auto flex w-full max-w-[1200px] flex-col items-center px-4 pt-8 text-center sm:px-8 md:pt-10 lg:px-12">
          <div className="mb-5 inline-block rounded-full border border-white/30 bg-gradient-to-br from-white/15 to-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md sm:px-5 sm:text-[13px]">
            {heroData?.badge_text || "India's Leading Platform"}
          </div>

          <h1 className="mb-4 max-w-4xl text-balance font-['Playfair_Display',serif] text-[32px] font-black leading-[1.2] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[56px]">
            {heroData?.title || 'All Your Loans, One Simple Solution'}
          </h1>

          <p className="max-w-2xl text-pretty text-base leading-relaxed text-gray-300 md:text-lg">
            {heroData?.description || 'Simplify your finances by merging all your loans into one easy EMI smarter, faster, and stress-free!'}
          </p>

          <a
            href={heroData?.button_link || '/personal-loan'}
            className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-3 text-[15px] font-semibold text-white backdrop-blur-md transition duration-300 hover:scale-105 hover:border-white/50 hover:bg-white/20"
          >
            {heroData?.button_text || 'Make Single EMI'}
          </a>
        </div>

        {/* Bottom Image */}
        <div className="relative z-30 mt-auto flex items-end justify-center px-4 pt-6">
          <img
            alt="EMI Settled"
            className="block h-auto max-h-[240px] w-auto max-w-full object-contain sm:max-h-[300px] md:max-h-[350px] lg:max-h-[400px]"
            src={heroData?.bottom_image || 'https://suryoday.bank.in/cms/uploads/Home_Loan_8b35f56123.png'}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://suryoday.bank.in/cms/uploads/Home_Loan_8b35f56123.png';
            }}
          />
        </div>

        {/* Circles Background Image */}
        <img
          alt=""
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-[1132px] object-contain"
          src="https://d2gvxogasgbiss.cloudfront.net/com/images/Circles.svg"
        />
      </section>
    </>
  );
};

export default HeroSection;