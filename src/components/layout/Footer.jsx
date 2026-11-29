import React, { useState, useEffect, useRef } from "react";

// ── Inline SVG icons ─────────────────────────────────────────────────────────
function ChevronDown({ className = "" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      className={className}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
function X({ className = "" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      className={className}>
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

// ── Config ────────────────────────────────────────────────────────────────────
const FALLBACK_LOGO = "https://res.cloudinary.com/dvsndenmu/image/upload/v1795947454/icf5x4qdnaucuuz5qyek.svg";
const LOGO_API_URL = "http://localhost/web/get_logo.php";
const STICKY_BAR_API_URL = "http://localhost/web/get_sticky_bar.php";

const DROPDOWNS = [
  {
    id: "calculators",
    title: "Types of Personal Loan EMI Calculators",
    links: [
      { href: "/personal-loan-emi-calculator", label: "Personal EMI Calculator" },
      { href: "/home-renovation-loan-emi-calculator", label: "Home Renovation EMI Calculator" },
      { href: "/marriage-loan-emi-calculator", label: "Wedding EMI Calculator" },
      { href: "/travel-loan-emi-calculator", label: "Travel and Vacation EMI Calculators" },
      { href: "/personal-loan-emi-calculator", label: "Instant Personal EMI Calculator" },
    ],
  },
  {
    id: "lenders",
    title: "Personal Loans by Lenders",
    links: [
      { href: "/rapidmoney-personal-loan", label: "RapidMoney Personal Loan" },
      { href: "/creditt+-personal-loan", label: "Creditt+ Personal Loan" },
      { href: "/fibe-personal-loan", label: "Fibe Personal Loan" },
      { href: "/flex-salary-personal-loan", label: "Flexsalary Personal Loan" },
      { href: "/moneyview-personal-loan", label: "Moneyview Personal Loan" },
      { href: "/zype-personal-loan", label: "Zype Personal Loan" },
      { href: "/lendingplate-personal-loan", label: "LendingPlate Personal Loan" },
      { href: "/loan112-personal-loan", label: "Loan112 Personal Loan" },
      { href: "/mpokket-personal-loan", label: "mPokket Personal Loan" },
      { href: "/olyv-personal-loan", label: "Olyv Personal Loan" },
      { href: "/poonawalla-personal-loan", label: "Poonawalla Personal Loan" },
    ],
  },
  {
    id: "location",
    title: "Personal Loans by Location",
    links: [
      { href: "/personal-loan-bangalore", label: "Personal Loan in Bangalore" },
      { href: "/personal-loan-chennai", label: "Personal Loan in Chennai" },
      { href: "/personal-loan-delhi", label: "Personal Loan in Delhi" },
      { href: "/personal-loan-hyderabad", label: "Personal Loan in Hyderabad" },
      { href: "/personal-loan-mumbai", label: "Personal Loan in Mumbai" },
      { href: "/emergency-expense-loan-bangalore", label: "Emergency Expense Loan in Bangalore" },
      { href: "/emergency-expense-loan-chennai", label: "Emergency Expense Loan in Chennai" },
      { href: "/emergency-expense-loan-delhi", label: "Emergency Expense Loan in Delhi" },
      { href: "/emergency-expense-loan-mumbai", label: "Emergency Expense Loan in Mumbai" },
      { href: "/emergency-expense-loan-pune", label: "Emergency Expense Loan in Pune" },
      { href: "/instant-personal-loan-bangalore", label: "Instant Personal Loan Bangalore" },
      { href: "/instant-personal-loan-ahmedabad", label: "Instant Personal Loan Ahmedabad" },
      { href: "/instant-personal-loan-chennai", label: "Instant Personal Loan Chennai" },
      { href: "/instant-personal-loan-delhi", label: "Instant Personal Loan Delhi" },
      { href: "/instant-personal-loan-mumbai", label: "Instant Personal Loan Mumbai" },
      { href: "/instant-personal-loan-hyderabad", label: "Instant Personal Loan Hyderabad" },
      { href: "/instant-personal-loan-jaipur", label: "Instant Personal Loan Jaipur" },
      { href: "/instant-personal-loan-kolkata", label: "Instant Personal Loan Kolkata" },
      { href: "/instant-personal-loan-pune", label: "Instant Personal Loan Pune" },
      { href: "/instant-personal-loan-surat", label: "Instant Personal Loan Surat" },
    ],
  },
  {
    id: "amount",
    title: "Personal Loan By Amount",
    links: [
      { href: "/1000000-instant-personal-loan", label: "₹10,00,000 Instant Personal Loan" },
      { href: "/100000-instant-personal-loan", label: "₹1,00,000 Instant Personal Loan" },
      { href: "/10000-instant-personal-loan", label: "₹10,000 Instant Personal Loan" },
      { href: "/1000-instant-personal-loan", label: "₹1000 Instant Personal Loan" },
      { href: "/1500000-instant-personal-loan", label: "₹15,00,000 Instant Personal Loan" },
      { href: "/15000-instant-personal-loan", label: "₹15,000 Instant Personal Loan" },
      { href: "/200000-instant-personal-loan", label: "₹2,00,000 Instant Personal Loan" },
      { href: "/20000-instant-personal-loan", label: "₹20,000 Instant Personal Loan" },
      { href: "/25000-instant-personal-loan", label: "₹25,000 Instant Personal Loan" },
      { href: "/300000-instant-personal-loan", label: "₹3,00,000 Instant Personal Loan" },
      { href: "/30000-instant-personal-loan", label: "₹30,000 Instant Personal Loan" },
      { href: "/3000-instant-personal-loan", label: "₹3000 Instant Personal Loan" },
      { href: "/400000-instant-personal-loan", label: "₹4,00,000 Instant Personal Loan" },
      { href: "/500000-instant-personal-loan", label: "₹5,00,000 Instant Personal Loan" },
      { href: "/50000-instant-personal-loan", label: "₹50,000 Instant Personal Loan" },
      { href: "/5000-instant-personal-loan", label: "₹5000 Instant Personal Loan" },
      { href: "/600000-instant-personal-loan", label: "₹6,00,000 Instant Personal Loan" },
      { href: "/70000-instant-personal-loan", label: "₹70,000 Instant Personal Loan" },
    ],
  },
  {
    id: "allCalculators",
    title: "ALL Calculators",
    links: [
      { href: "/apy-calculator", label: "APY Calculator" },
      { href: "/cagr-calculator", label: "CAGR Calculator" },
      { href: "/epf-calculator", label: "EPF Calculator" },
      { href: "/fixed-deposit-calculator", label: "Fixed Deposit Calculator" },
      { href: "/gratuity-calculator", label: "Gratuity Calculator" },
      { href: "/gst-calculator", label: "GST Calculator" },
      { href: "/hra-calculator", label: "HRA Calculator" },
      { href: "/income-tax-calculator", label: "Income Tax Calculator" },
      { href: "/inflation-calculator", label: "Inflation Calculator" },
      { href: "/kvp-calculator", label: "KVP Calculator" },
      { href: "/loan-eligibility-calculator", label: "Loan Eligibility Calculator" },
      { href: "/mahila-samman-calculator", label: "Mahila Samman Calculator" },
      { href: "/mutual-funds-calculator", label: "Mutual Funds Calculator" },
      { href: "/nsc-calculator", label: "NSC Calculator" },
      { href: "/post-office-mis-calculator", label: "Post Office MIS Calculator" },
      { href: "/ppf-calculator", label: "PPF Calculator" },
      { href: "/recurring-deposit-calculator", label: "Recurring Deposit Calculator" },
      { href: "/salary-calculator", label: "Salary Calculator" },
      { href: "/scss-calculator", label: "SCSS Calculator" },
      { href: "/simple-interest-calculator", label: "Simple Interest Calculator" },
      { href: "/sip-calculator", label: "SIP Calculator" },
      { href: "/ssy-calculator", label: "SSY Calculator" },
      { href: "/tds-calculator", label: "TDS Calculator" },
      { href: "/personal-loan-emi-calculator", label: "EMI Calculator" },
    ],
  },
];

const SOCIAL_LINKS = [
  { href: "https://www.instagram.com/PaisaCred_official/", alt: "Instagram", src: "/icons/instagram.svg" },
  { href: "https://linkedin.com/company/PaisaCred/", alt: "LinkedIn", src: "/icons/linkedin.svg" },
  { href: "https://www.facebook.com/PaisaCred.in", alt: "Facebook", src: "/icons/facebook.svg" },
  { href: "https://www.youtube.com/@PaisaCred", alt: "YouTube", src: "/icons/youtube.svg" },
];

// ── Component ─────────────────────────────────────────────────────────────────
const Footer = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showStickyBar, setShowStickyBar] = useState(true);
  const [darkLogoUrl, setDarkLogoUrl] = useState(FALLBACK_LOGO);
  
  // ── Sticky Bar Dynamic State ──
  const [barData, setBarData] = useState(null);
  const [barLoading, setBarLoading] = useState(true);

  const dropdownRefs = useRef({});
  const panelRefs = useRef({});

  // Logo fetch
  useEffect(() => {
    fetch(LOGO_API_URL, { cache: "no-store" })
      .then((r) => r.ok ? r.json() : Promise.reject())
      .then((data) => {
        if (data?.success && data.dark_logo_url) {
          setDarkLogoUrl(data.dark_logo_url);
        }
      })
      .catch(() => {/* keep fallback */ });
  }, []);

  // Sticky Bar Fetch
  useEffect(() => {
    fetch(STICKY_BAR_API_URL, { cache: "no-store" })
      .then((r) => r.ok ? r.json() : Promise.reject())
      .then((res) => {
        if (res.success && res.data) {
          setBarData(res.data);
        }
      })
      .catch(() => console.error("Failed to load sticky bar data"))
      .finally(() => setBarLoading(false));
  }, []);

  // Close dropdown when clicking outside - but NOT when clicking inside the panel
  useEffect(() => {
    if (!openDropdown) return;

    const handleClickOutside = (event) => {
      const dropdownButton = dropdownRefs.current[openDropdown];
      const dropdownPanel = panelRefs.current[openDropdown];

      const isOutsideButton = dropdownButton && !dropdownButton.contains(event.target);
      const isOutsidePanel = dropdownPanel && !dropdownPanel.contains(event.target);

      if (isOutsideButton && isOutsidePanel) {
        setOpenDropdown(null);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdown]);

  const toggleDropdown = (id) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const activeDropdown = DROPDOWNS.find((d) => d.id === openDropdown);

  // Fallback data if API fails
  const data = barData || {
    title: "Your next EMI could be ",
    title_highlight: "lower.",
    subtitle: "Check your Financial Peace Score and get a personalised AI Loan Optimisation Plan from 50+ RBI-regulated lenders.",
    image_url: "https://d2gvxogasgbiss.cloudfront.net/com/images/Footer/stickyFooterImg.png",
    cta_text: "Check My Plan - Free",
    cta_link: "/dcai/m?utm_source=organic&utm_medium=website&utm_campaign=footer_sticky_cta&keyword=check_my_plan_free",
    feature_1_text: "Lower EMI options",
    feature_2_text: "Multiple loan products",
    feature_3_text: "Personalised action plan",
  };

  return (
    <>
      {/* ── Floating Sticky CTA Bar ────────────────────────────────────────── */}
      {!barLoading && showStickyBar && (
        <div className="fixed bottom-4 left-0 right-0 z-50 px-3 sm:px-5 flex justify-center pointer-events-none font-sans">
          <div
            className="pointer-events-auto relative flex w-full max-w-[1240px] flex-wrap items-center gap-x-5 gap-y-4 rounded-[20px] border border-[rgba(74,152,255,0.25)] py-4 pr-14 pl-4 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)] sm:pl-5 min-[1200px]:flex-nowrap"
            style={{
              background: "radial-gradient(ellipse 45% 130% at 0% 0%, #0E2A55 0%, rgba(14,42,85,0) 100%), #02040A",
            }}
            role="region"
            aria-label="Loan offer banner"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setShowStickyBar(false)}
              className="absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0F1A] text-white transition hover:bg-[#2A3554]"
              aria-label="Close offer bar"
            >
              <X className="h-[18px] w-[18px]" />
            </button>

            {/* Left: Image (src from DB) */}
            {data.image_url && (
              <img
                src={data.image_url}
                alt=""
                className="hidden h-14 w-auto max-w-[64px] shrink-0 object-contain sm:block"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            )}

            {/* Left: Headline + Subcopy */}
            <div className="min-w-0 flex-[1_1_300px]">
              <p className="text-[clamp(19px,2.1vw,26px)] leading-[1.2] font-bold tracking-[-0.025em] text-white">
                {data.title}
                <span className="text-[#4A98FF]">{data.title_highlight}</span>
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.4] text-[#C7D2E8] sm:text-[15px]">
                {data.subtitle}
              </p>
            </div>

            {/* Center: Feature Icons */}
            <div className="hidden h-[66px] shrink-0 items-center gap-2 border-l border-white/15 pl-4 min-[1200px]:flex">
              {/* Feature 1 */}
              <div className="flex w-[92px] flex-col items-center gap-1.5 text-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8CC1FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
                </svg>
                <div className="text-[13px] leading-[1.25] font-bold text-balance text-white">
                  {data.feature_1_text}
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex w-[92px] flex-col items-center gap-1.5 text-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8CC1FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l9 5-9 5-9-5 9-5z" />
                  <path d="M3 13l9 5 9-5" />
                </svg>
                <div className="text-[13px] leading-[1.25] font-bold text-balance text-white">
                  {data.feature_2_text}
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex w-[92px] flex-col items-center gap-1.5 text-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8CC1FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" />
                </svg>
                <div className="text-[13px] leading-[1.25] font-bold text-balance text-white">
                  {data.feature_3_text}
                </div>
              </div>
            </div>

            {/* Right: CTA Button */}
            <a
              className="ml-auto inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-white px-[22px] text-[15px] font-bold whitespace-nowrap text-[#0A0A0A] shadow-[0_0_24px_rgba(255,255,255,0.18)] transition hover:scale-[1.02] hover:bg-[#EAF3FF] sm:h-14 sm:text-[17px]"
              href={data.cta_link}
            >
              {data.cta_text} <span className="text-lg text-[#2A86FF]">→</span>
            </a>
          </div>
        </div>
      )}

      {/* ── Main footer ───────────────────────────────────────────────────── */}
      <footer className="w-full bg-black px-4 py-8 pb-24 sm:px-6 md:px-8 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">

          {/* Top content */}
          <div className="mb-10 mt-4 flex flex-col gap-8 lg:flex-row lg:gap-12 md:justify-between">
            <div className="flex flex-1 flex-col gap-5">
              <div className="flex justify-center lg:justify-start">
                <img
                  src={darkLogoUrl}
                  alt="PaisaCredLogo"
                  loading="lazy"
                  width={180}
                  height={45}
                  className="h-auto w-[160px] brightness-0 invert sm:w-[180px] lg:w-[200px]"
                  onError={(e) => { e.currentTarget.src = FALLBACK_LOGO; }}
                />
              </div>
              <p className="text-center text-sm font-medium leading-relaxed text-gray-300 sm:text-base lg:max-w-md lg:text-left">
                PaisaCred is India's leading online loans marketplace led by a Mumbai-based team of fintech experts
                aiming to bring transparency, simplicity, and convenience to borrowing money.
              </p>
            </div>

            <div className="flex-[2] grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
              {[
                {
                  heading: "Company",
                  links: [
                    { href: "/about-us", label: "About us" },
                    { href: "/press-room", label: "Press Room" },
                  ],
                },
                {
                  heading: "Personal Loan",
                  links: [
                    { href: "/instant-personal-loan", label: "Instant Personal Loan" },
                    { href: "/travel-and-vacation-loan", label: "Travel and Vacation Loan" },
                    { href: "/wedding-loan", label: "Wedding Loan" },
                    { href: "/home-renovation-loan", label: "Home Renovation Loan" },
                    { href: "/emergency-expense-loan", label: "Emergency Expenses Loan" },
                    { href: "/personal-loan", label: "Personal Loan" },
                  ],
                },
                {
                  heading: "Help",
                  links: [
                    { href: "/personal-loan-emi-calculator", label: "Personal Loan EMI Calculator" },
                    { href: "/faq", label: "FAQ" },
                    { href: "/blogs", label: "Our Blog" },
                    { href: "/contact-us", label: "Contact us" },
                    { href: "/partners", label: "Lending Partners" },
                    { href: "/sitemap", label: "SiteMap" },
                    { href: "/calculators", label: "All Calculators" },
                  ],
                },
                {
                  heading: "Useful Links",
                  links: [
                    { href: "/privacy-policy", label: "Privacy Policy" },
                    { href: "/terms-condition", label: "Terms & Conditions" },
                    { href: "/customer-grievance-redressal", label: "Customer Grievance Redressal", newTab: true },
                  ],
                },
              ].map(({ heading, links }) => (
                <div key={heading} className="py-2">
                  <h4 className="mb-3 text-base font-bold text-white">{heading}</h4>
                  <ul className="flex flex-col space-y-2 text-sm font-normal text-gray-400">
                    {links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          className="transition-colors hover:text-[#6232FF]"
                          {...(l.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* ── Dropdown SEO section ─────────────────────────────────────── */}
          <div className="mt-4 border-t border-gray-800 pt-8">
            {/* Trigger buttons row */}
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-5">
              {DROPDOWNS.map((dd) => (
                <div
                  key={dd.id}
                  ref={(el) => {
                    if (el) dropdownRefs.current[dd.id] = el;
                  }}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={() => toggleDropdown(dd.id)}
                    aria-expanded={openDropdown === dd.id}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 transition-all duration-300 hover:bg-gray-900"
                  >
                    <h4 className="text-left text-sm font-bold text-gray-300 transition-colors duration-300 group-hover:text-[#6232FF]">
                      {dd.title}
                    </h4>
                    <ChevronDown
                      className={`ml-2 h-4 w-4 shrink-0 text-gray-400 transition-transform duration-300 ${openDropdown === dd.id ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
              ))}
            </div>

            {/* Full-width panel - This is where links are */}
            {activeDropdown && (
              <div
                ref={(el) => {
                  if (el) panelRefs.current[activeDropdown.id] = el;
                }}
                className="mt-4 w-full rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-xl"
              >
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {activeDropdown.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="inline-block py-2 text-xs text-gray-300 transition-colors hover:text-[#6232FF] hover:underline sm:text-sm"
                      onClick={(e) => {
                        console.log('Navigating to:', link.href);
                        setTimeout(() => {
                          setOpenDropdown(null);
                        }, 100);
                      }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="my-8 border-t border-gray-800" />

          {/* Bottom bar */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-center text-3xl font-light leading-tight tracking-wide text-white sm:text-4xl md:text-5xl lg:text-left lg:text-6xl">
              Get Credit.
              <br />
              Get Going.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-end">
              {SOCIAL_LINKS.map(({ href, alt, src }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="block transition-transform hover:scale-110">
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full brightness-0 invert hover:opacity-80 sm:h-10 sm:w-10"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="my-8 border-t border-gray-800" />

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center text-sm font-medium text-gray-500 sm:text-left">
              CIN: U67110MH2021PTC357625
            </div>
            <div className="text-center text-xs font-medium text-gray-600">
              Copyright © 2026 PaisaCred Pvt. Ltd. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;