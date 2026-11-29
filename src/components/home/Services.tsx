import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

type TabKey = "loans" | "gold" | "score";

const tabs: { key: TabKey; label: string; icon: string }[] = [
  { key: "loans", label: "Loans", icon: "🏠" },
  { key: "gold", label: "Digital Gold", icon: "🪙" },
  { key: "score", label: "Credit Score", icon: "📊" },
];

const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
  
  * {
    font-family: 'Montserrat', sans-serif;
  }
`;

export default function Services() {
  const [activeTab, setActiveTab] = useState<TabKey>("loans");
  const navigate = useNavigate();

  return (
    <>
      <style>{fontStyle}</style>
      <section className="bg-white w-full py-12 md:py-20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Heading */}
          <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800 mb-4">
            Financial Solutions Tailored for You
          </h2>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto mb-12 sm:mb-16">
            Explore our comprehensive range of financial products designed to meet your unique needs
          </p>

          {/* Tabs - Responsive */}
          <div className="flex justify-center mb-12 sm:mb-16 overflow-x-auto pb-2">
            <div className="flex bg-gray-100 p-1 rounded-full gap-1 min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition whitespace-nowrap
                    ${activeTab === tab.key
                      ? "bg-white text-blue-600 shadow"
                      : "text-gray-600 hover:text-gray-900"
                    }`}
                >
                  <span className="text-sm sm:text-base">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {activeTab === "loans" && <Loans />}
              {activeTab === "gold" && <DigitalGold />}
              {activeTab === "score" && <CreditScore />}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

/* ================= LOANS ================= */

function Loans() {
  const navigate = useNavigate();

  const items = [
    {
      title: "Home Loans",
      desc: "Rates from 8.40% with tenures up to 30 years",
      icon: "🏡",
      link: "/loans/home-loan"
    },
    {
      title: "Personal Loans",
      desc: "Up to ₹50 lakhs with 24-hour approval",
      icon: "💼",
      link: "/loans/personal-loan"
    },
    {
      title: "Business Loans",
      desc: "MSME loans up to ₹5 crores",
      icon: "🏢",
      link: "/loans/business-loan"
    },
    {
      title: "Loan Against Property",
      desc: "Leverage your assets for larger amounts",
      icon: "🏠",
      link: "/loans/loan-against-property"
    },
  ];

  const handleApplyClick = () => {
    navigate("/apply-now");
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => navigate(item.link)}
            className="block cursor-pointer group"
          >
            <div
              className="rounded-2xl p-5 sm:p-6 text-left h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F5FF 100%)',
                borderRadius: '16px',
                border: '1px solid rgba(0, 112, 243, 0.1)'
              }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-blue-50 rounded-xl mb-4 text-xl sm:text-2xl group-hover:bg-blue-100 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-gray-800">{item.title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm mb-4">{item.desc}</p>
              <span className="text-blue-600 text-xs sm:text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more <ArrowRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleApplyClick}
        className="inline-block bg-blue-600 text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-blue-700 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
      >
        Apply for a Loan →
      </button>
    </>
  );
}

/* ================= DIGITAL GOLD ================= */

const goldProducts = [
  {
    title: "24K Digital Gold",
    desc: "Start investing with as low as ₹10. Pure 24K gold backed by MMTC-PAMP",
    icon: "🪙",
    link: "/digital-gold/invest",
    price: "₹10"
  },
  {
    title: "Gold Accumulation Plan",
    desc: "SIP in gold starting at ₹500/month. Build wealth over time",
    icon: "📈",
    link: "/digital-gold/sip",
    price: "₹500/month"
  },
  {
    title: "Physical Gold Delivery",
    desc: "Convert digital gold to physical coins and bars delivered at home",
    icon: "🚚",
    link: "/digital-gold/delivery",
    price: "Free Delivery"
  }
];

function DigitalGold() {
  const navigate = useNavigate();

  const handleStartInvesting = () => {
    navigate("/digital-gold");
  };

  const handleLearnMore = () => {
    navigate("/digital-gold/learn");
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
        {goldProducts.map((product, i) => (
          <div
            key={i}
            onClick={() => navigate(product.link)}
            className="block cursor-pointer group"
          >
            <div
              className="rounded-2xl p-5 sm:p-6 lg:p-8 text-left h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F5FF 100%)',
                borderRadius: '16px',
                border: '1px solid rgba(0, 112, 243, 0.1)'
              }}
            >
              <div className="flex items-center justify-between mb-5 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-blue-50 rounded-xl text-xl sm:text-2xl group-hover:bg-blue-100 transition-colors">
                  {product.icon}
                </div>
                <span className="text-blue-600 font-bold text-xs sm:text-sm">{product.price}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-800">{product.title}</h3>
              <p className="text-gray-500 text-sm sm:text-base mb-5 sm:mb-6">{product.desc}</p>
              <span className="text-blue-600 text-xs sm:text-sm font-medium inline-flex items-center gap-1 sm:gap-2 group-hover:gap-2 transition-all">
                Invest now <ArrowRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={handleStartInvesting}
          className="inline-block bg-blue-600 text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-blue-700 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] text-center"
        >
          Start Investing →
        </button>
        <button
          onClick={handleLearnMore}
          className="inline-block border-2 border-blue-600 text-blue-600 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-blue-50 transition-all duration-200 text-center"
        >
          Learn More
        </button>
      </div>
    </>
  );
}

/* ================= CREDIT SCORE ================= */

const scoreProducts = [
  {
    title: "Instant Credit Score",
    desc: "Get your free credit score instantly with detailed analysis",
    icon: "📊",
    link: "/credit-score/check"
  },
  {
    title: "Credit Report",
    desc: "Detailed credit report with payment history and inquiries",
    icon: "📋",
    link: "/credit-score/report"
  },
  {
    title: "Score Improvement Tips",
    desc: "Personalized recommendations to improve your credit score",
    icon: "🎯",
    link: "/credit-score/tips"
  }
];

function CreditScore() {
  const navigate = useNavigate();

  const handleCheckScore = () => {
    navigate("/credit-score/check");
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
        {scoreProducts.map((product, i) => (
          <div
            key={i}
            onClick={() => navigate(product.link)}
            className="block cursor-pointer group"
          >
            <div
              className="rounded-2xl p-5 sm:p-6 lg:p-8 text-left h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F5FF 100%)',
                borderRadius: '16px',
                border: '1px solid rgba(0, 112, 243, 0.1)'
              }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-blue-50 rounded-xl mb-5 sm:mb-6 text-xl sm:text-2xl group-hover:bg-blue-100 transition-colors">
                {product.icon}
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-2 text-gray-800">{product.title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm mb-5 sm:mb-6">{product.desc}</p>
              <span className="text-blue-600 text-xs sm:text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Check now <ArrowRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleCheckScore}
        className="inline-block bg-blue-600 text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-blue-700 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
      >
        Check Credit Score →
      </button>
    </>
  );
}