import { useState, useEffect, useRef, useCallback } from "react";

// ─── Safe pathname hook (no react-router dependency) ─────────────────────────
function useSafePathname() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return pathname;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const FALLBACK_LOGO =
  "https://res.cloudinary.com/dvsndenmu/image/upload/v1795947453/ftgshhy94tb6zhuaavb5.png";

const LOGO_API_URL = "http://localhost/web/get_logo.php";

async function fetchLogos() {
  try {
    const res = await fetch(LOGO_API_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`Logo API ${res.status}`);
    return res.json();
  } catch {
    return { success: true, header_logo_url: FALLBACK_LOGO, menu_logo_url: FALLBACK_LOGO };
  }
}

// ─── Nav Data ─────────────────────────────────────────────────────────────────
const NAV_DATA = {
  products: {
    label: "Products",
    cta: { href: "/personal-loan", label: "Apply Now" },
    cards: [
      {
        title: "Personal Loan",
        href: "/personal-loan",
        items: [
          { label: "Travel Loan",           href: "/personal-loan/personal-loan-for-travel",            icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Travel_9ac23ecf51.svg" },
          { label: "Marriage Loan",         href: "/personal-loan/personal-loan-for-marriage",          icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Marriage_24161d1bbe.svg" },
          { label: "Medical Loan",          href: "/personal-loan/medical-loan",                        icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Medical_7b33b9a873.svg" },
          { label: "Education Loan",        href: "/personal-loan/personal-loan-for-education",         icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Education_4da8cc19d0.svg" },
          { label: "Home Renovation Loan",  href: "/personal-loan/personal-loan-for-home-renovation",   icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Home_Renovation_e651e9152e.svg" },
          { label: "Car Loan",              href: "/personal-loan/personal-loan-for-car",               icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Car_Loan_e8423a9a28.svg" },
          { label: "Two Wheeler Loan",      href: "/personal-loan/personal-loan-for-two-wheeler-loan",  icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/2_Wheeler_Loan_900f8970fb.svg" },
          { label: "Used Car Loan",         href: "/personal-loan/personal-loan-for-used-car",          icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Used_Car_Loan_6d6a04afe1.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Personal_loan_banner_1_e06982a015.png",
          title: "Personal Loan up to ₹5 Lakhs",
          subtitle: "Instant Approval | 100% Digital | Minimal Documentation* | 0% interest up to 30 days.",
        },
      },
      {
        title: "Payments",
        href: "https://sf.PaisaCred.com/payments",
        items: [
          { label: "UPI",                     href: "https://sf.PaisaCred.com/payments",                 icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Container_0681a5de11.svg" },
          { label: "Bill Payment",            href: "https://sf.PaisaCred.com/payments",                 icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Container_4ff6a9a311.svg" },
          { label: "Credit Card Bill Payment",href: "https://www.PaisaCred.com/credit-card-bill-payment",icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/CCBP_f6d09226c0.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/UPI_Banner_c8c894632a.svg",
          title: "Bill Payments Using PaisaCred UPI",
          subtitle: "Send money instantly to anyone, pay bills, and make merchant payments with PaisaCred's secure UPI service.",
        },
      },
      {
        title: "Corporate Bonds",
        href: "/wealth-home",
        items: [
          { label: "Invest in Bonds",      href: "/wealth-home",            icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Invest_in_Bonds_d314711697.svg" },
          { label: "Investment Dashboard", href: "/investment/bonds/login", icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Become_Wealth_Partner_84503e0906.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/corporate_bonds_banner_1_dedbb9e77d.png",
          title: "Corporate Bonds",
          subtitle: "Diversify your portfolio & compound your income with investment-grade bonds.",
        },
      },
      {
        title: "Insurance",
        href: "/insurance",
        items: [
          { label: "Loan & EMI Protect", href: "/insurance", icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Loan_and_EMI_Protect_e33c0f9fe6.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/corporate_bonds_banner_1_1_661fda0c3e.png",
          title: "Insurance",
          subtitle: "Ensure safety in true form with affordable, high-impact insurance plans.",
        },
      },
    ],
  },
  company: {
    label: "Company",
    cta: { href: "/contact-us", label: "Want to know more? Contact us" },
    cards: [
      {
        title: "About Us",
        href: "/about-us",
        items: [
          { label: "Culture",        href: "/culture",                              icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Culture_0fa2e86a0a.svg" },
          { label: "Why Us",         href: "/why-us",                               icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Why_us_f5f948c4a8.svg" },
          { label: "News",           href: "/newsroom",                             icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/News_2337231809.svg" },
          { label: "Budget Updates", href: "/blogs/budget-latest-news-and-updates", icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Budget_Updates_195ead98f6.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Connect_with_us_1_eb3b247d04.png",
          title: "Connect with us",
          subtitle: "Fund your emergency with minimal documentation and instant disbursal.",
        },
      },
      {
        title: "Careers",
        href: "/careers",
        items: [
          { label: "Be part of the journey", href: "/careers#join",    icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Be_part_of_the_journey_cb187252fb.svg" },
          { label: "Perks and Benefits",     href: "/careers#perks",   icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Perks_and_Benefits_87b0c0a9a1.svg" },
          { label: "Employee Stories",       href: "/careers#stories", icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Employee_Stories_23b32600c5.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/100_Digital_Process_1_1_d65e6a12f4.png",
          title: "Personal Loan",
          subtitle: "Fund your emergency with minimal documentation and instant disbursal.",
        },
      },
    ],
  },
  resources: {
    label: "Resources",
    cta: { href: "/calculators", label: "Calculate" },
    cards: [
      {
        title: "Calculators",
        href: "/calculators",
        items: [
          { label: "Travel Loan Calculator",          href: "/calculators/travel-loan-emi-calculator",          icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Travel_9ac23ecf51.svg" },
          { label: "Home Renovation Loan Calculator", href: "/calculators/home-renovation-loan-emi-calculator", icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Home_Renovation_e651e9152e.svg" },
          { label: "Marriage Loan Calculator",        href: "/calculators/marriage-loan-emi-calculator",        icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Marriage_24161d1bbe.svg" },
          { label: "Car Loan Calculator",             href: "/calculators/car-loan-emi-calculator",             icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Car_Loan_e8423a9a28.svg" },
          { label: "Medical Loan Calculator",         href: "/calculators/medical-loan-emi-calculator",         icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Medical_7b33b9a873.svg" },
          { label: "Two Wheeler Loan Calculator",     href: "/calculators/two-wheeler-loan-emi-calculator",     icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/2_Wheeler_Loan_900f8970fb.svg" },
          { label: "Education Loan Calculator",       href: "/calculators/education-loan-emi-calculator",       icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Education_4da8cc19d0.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Calculate_your_EMI_1_12d05c1f2f.png",
          title: "Calculate your EMI",
          subtitle: "Fund your emergency with minimal documentation and instant disbursal.",
        },
      },
      {
        title: "Loan App",
        href: "/personal-loan-app",
        items: [
          { label: "Vehicle Loan App", href: "/personal-loan-app/personal-loan-app-for-vehicle-loan", icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/2_Wheeler_Loan_900f8970fb.svg" },
          { label: "Travel Loan App",  href: "/personal-loan-app/personal-loan-app-for-travel",       icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Travel_9ac23ecf51.svg" },
          { label: "Student Loan App", href: "/personal-loan-app/personal-loan-app-for-students",     icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Education_d5d06238da.svg" },
          { label: "Medical Loan App", href: "/personal-loan-app/personal-loan-app-for-medical",      icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Medical_7b33b9a873.svg" },
          { label: "Marriage Loan App",href: "/personal-loan-app/personal-loan-app-for-marriage",     icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Marriage_24161d1bbe.svg" },
          { label: "Car Loan App",     href: "/personal-loan-app/personal-loan-app-for-car",          icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/Car_Loan_e8423a9a28.svg" },
          { label: "Bike Loan App",    href: "/personal-loan-app/personal-loan-app-for-bike",         icon: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/2_Wheeler_Loan_900f8970fb.svg" },
        ],
        featured: {
          img: "https://assets.PaisaCred.com/public/PaisaCred-cms-website/100_Digital_Process_1_01ea4d9448.png",
          title: "100% digital process",
          subtitle: "Fund your emergency with minimal documentation and instant disbursal.",
        },
      },
    ],
  },
};

// ─── Icons ────────────────────────────────────────────────────────────────────
function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
      style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "rotate(0deg)", marginLeft: 4, flexShrink: 0 }}>
      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function LoginIcon({ size = 16 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" width={size} height={size}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
    </svg>
  );
}

// ─── Desktop MegaMenu panel ───────────────────────────────────────────────────
function MegaMenu({ panelKey, onMouseEnter, onMouseLeave }) {
  const panel = NAV_DATA[panelKey];
  const [activeCard, setActiveCard] = useState(0);
  if (!panel) return null;
  const card = panel.cards[activeCard];

  return (
    <div className="sf-megamenu" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <div className="sf-megamenu__inner">
        <div className="sf-megamenu__body">

          {/* Left: card list */}
          <div className="sf-megamenu__cards">
            {panel.cards.map((c, i) => (
              <a key={i} href={c.href}
                className={`sf-megamenu__card${activeCard === i ? " sf-megamenu__card--active" : ""}`}
                onMouseEnter={() => setActiveCard(i)}>
                {c.title}
              </a>
            ))}
          </div>

          <div className="sf-megamenu__vdiv" />

          {/* Center: items grid */}
          <div className="sf-megamenu__items">
            {card.items.map((item, i) => (
              <a key={i} href={item.href} className="sf-megamenu__item">
                <span className="sf-megamenu__item-icon">
                  <img src={item.icon} alt={item.label} width={18} height={18} />
                </span>
                <span className="sf-megamenu__item-label">{item.label}</span>
              </a>
            ))}
          </div>

          <div className="sf-megamenu__vdiv" />

          {/* Right: featured */}
          <div className="sf-megamenu__featured">
            <img src={card.featured.img} alt={card.featured.title} className="sf-megamenu__featured-img" />
            <div className="sf-megamenu__featured-title">{card.featured.title}</div>
            <div className="sf-megamenu__featured-sub">{card.featured.subtitle}</div>
          </div>
        </div>
        <a href={panel.cta.href} className="sf-megamenu__cta">{panel.cta.label}</a>
      </div>
    </div>
  );
}

// ─── Mobile accordion inner ───────────────────────────────────────────────────
function MobileAccordion({ panelKey, onClose }) {
  const panel = NAV_DATA[panelKey];
  const [openCard, setOpenCard] = useState(null);
  if (!panel) return null;

  return (
    <div className="mob-section">
      {panel.cards.map((card, ci) => (
        <div key={ci} className="mob-card">
          <button className="mob-card__header" type="button"
            onClick={() => setOpenCard(openCard === ci ? null : ci)}>
            <a href={card.href} className="mob-card__title"
              onClick={(e) => e.stopPropagation()}>
              {card.title}
            </a>
            <ChevronDown open={openCard === ci} />
          </button>
          {openCard === ci && (
            <div className="mob-card__items">
              {card.items.map((item, ii) => (
                <a key={ii} href={item.href} className="mob-item" onClick={onClose}>
                  <span className="mob-item__icon">
                    <img src={item.icon} alt={item.label} width={16} height={16} />
                  </span>
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Mobile Drawer (slides from LEFT, matching reference) ─────────────────────
function MobileDrawer({ open, onClose, headerLogoUrl }) {
  const [openSection, setOpenSection] = useState(null);
  const drawerRef = useRef(null);
  const pathname = useSafePathname();

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) setOpenSection(null);
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Outside click close
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Overlay */}
      <div
        className={`mob-overlay${open ? " mob-overlay--open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer — slides from LEFT */}
      <div
        ref={drawerRef}
        className={`mob-drawer${open ? " mob-drawer--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        {/* Header */}
        <div className="mob-drawer__header">
          <a href="/" onClick={onClose}>
            <img
              src={headerLogoUrl}
              alt="PaisaCred"
              style={{ height: 52, width: "auto", maxWidth: 130, objectFit: "contain" }}
              onError={(e) => { e.currentTarget.src = FALLBACK_LOGO; }}
            />
          </a>
          <button className="mob-drawer__close" onClick={onClose} aria-label="Close menu" type="button">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#2d3748">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="mob-drawer__body">

          {/* Home link */}
          <a
            href="/"
            onClick={onClose}
            className={`mob-navlink${isActive("/") ? " mob-navlink--active" : ""}`}
          >
            Home
          </a>

          {/* Accordion sections */}
          {Object.entries(NAV_DATA).map(([key, panel]) => (
            <div key={key} className="mob-section-wrap">
              <button
                className={`mob-section__toggle${openSection === key ? " mob-section__toggle--open" : ""}`}
                onClick={() => setOpenSection(openSection === key ? null : key)}
                type="button"
              >
                <span>{panel.label}</span>
                <ChevronDown open={openSection === key} />
              </button>
              {openSection === key && (
                <MobileAccordion panelKey={key} onClose={onClose} />
              )}
            </div>
          ))}

          {/* Blogs */}
          <a
            href="/blogs"
            onClick={onClose}
            className={`mob-navlink${isActive("/blogs") ? " mob-navlink--active" : ""}`}
          >
            Blogs
          </a>
        </div>

        {/* Footer: Login + Apply Now */}
        <div className="mob-drawer__footer">
          <a
            href="https://lending-journey.PaisaCred.com/login"
            target="_blank"
            rel="noreferrer"
            className="mob-login-btn"
            onClick={onClose}
          >
            <LoginIcon size={16} />
            Login
          </a>
          <a
            href="https://lending-journey.PaisaCred.com/login"
            target="_blank"
            rel="noreferrer"
            className="mob-apply-btn"
            onClick={onClose}
          >
            Apply Now
          </a>
        </div>
      </div>
    </>
  );
}

// ─── Main Header ──────────────────────────────────────────────────────────────
export default function Header() {
  const pathname = useSafePathname();

  const [headerLogoUrl, setHeaderLogoUrl] = useState(FALLBACK_LOGO);
  const [menuLogoUrl, setMenuLogoUrl] = useState(FALLBACK_LOGO);
  const [logoLoading, setLogoLoading] = useState(true);

  const [activeMega, setActiveMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeTimer = useRef(null);
  const megaRef = useRef(null);

  // Logo fetch
  useEffect(() => {
    fetchLogos().then((d) => {
      if (d?.success) {
        if (d.header_logo_url) setHeaderLogoUrl(d.header_logo_url);
        if (d.menu_logo_url) setMenuLogoUrl(d.menu_logo_url);
      }
    }).finally(() => setLogoLoading(false));
  }, []);

  // Outside click → close megamenu
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest(".sf-megamenu") && !e.target.closest(".sf-nav-pill")) {
        setActiveMega(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const openMega = useCallback((key) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMega(key);
  }, []);

  const scheduledClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveMega(null), 120);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const LogoImg = ({ src }) =>
    logoLoading ? (
      <div style={{ width: 120, height: 32, background: "#e2e8f0", borderRadius: 6, animation: "sf-pulse 1.5s infinite" }} />
    ) : (
      <img
        src={src}
        alt="PaisaCred"
        style={{ height: 32, width: "auto", maxWidth: 140, objectFit: "contain", display: "block" }}
        onError={(e) => { e.currentTarget.src = FALLBACK_LOGO; }}
      />
    );

  return (
    <>
      <style>{`
        /* ── Reset ── */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { padding-top: 64px; }
        html { scroll-behavior: smooth; }
        * { scroll-margin-top: 80px; }

        /* ── Keyframes ── */
        @keyframes sf-pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
        @keyframes sf-megaSlide {
          from { opacity:0; transform:translateY(-6px); }
          to   { opacity:1; transform:translateY(0); }
        }

        /* ── Navbar ── */
        .sf-navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 9999;
          background: #fff;
          border-bottom: 1px solid rgba(0,0,0,0.08);
          height: 64px;
        }
        .sf-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          height: 100%;
          gap: 16px;
        }

        /* ── Desktop nav links ── */
        .sf-navlinks {
          display: flex;
          align-items: center;
          gap: 4px;
          flex: 1;
          justify-content: center;
        }
        .sf-nav-pill {
          display: flex;
          align-items: center;
          padding: 8px 14px;
          font-size: 14px;
          font-weight: 500;
          color: #4a5568;
          background: transparent;
          border: none;
          cursor: pointer;
          border-radius: 8px;
          transition: background .15s, color .15s;
          text-decoration: none;
          white-space: nowrap;
        }
        .sf-nav-pill:hover,
        .sf-nav-pill--active {
          background: #ebf8ff;
          color: #2b6cb0;
        }

        /* ── Desktop CTA group ── */
        .sf-cta-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .sf-login-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          font-size: 14px;
          font-weight: 600;
          color: #3182ce;
          border: 1.5px solid #3182ce;
          border-radius: 9999px;
          text-decoration: none;
          background: transparent;
          transition: background .15s, transform .15s;
          white-space: nowrap;
        }
        .sf-login-btn:hover {
          background: #ebf8ff;
          transform: translateY(-1px);
        }
        .sf-apply-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 22px;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #3182ce, #2c5282);
          border-radius: 9999px;
          text-decoration: none;
          transition: transform .15s, box-shadow .15s;
          white-space: nowrap;
        }
        .sf-apply-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(49,130,206,.35);
        }

        /* ── Mobile action strip ── */
        .sf-mob-actions {
          display: none;
          align-items: center;
          gap: 8px;
        }
        .sf-mob-login-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 600;
          color: #3182ce;
          border: 1.5px solid #3182ce;
          border-radius: 9999px;
          text-decoration: none;
          white-space: nowrap;
        }
        .sf-mob-apply-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #3182ce, #2c5282);
          border-radius: 9999px;
          text-decoration: none;
          white-space: nowrap;
        }
        .sf-hamburger {
          display: none;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 6px;
          align-items: center;
          justify-content: center;
          transition: background .15s;
        }
        .sf-hamburger:hover { background: #f7fafc; }

        /* ── Desktop MegaMenu ── */
        .sf-megamenu {
          position: fixed;
          top: 64px; left: 0; right: 0;
          background: #fff;
          border-top: 1px solid #e2e8f0;
          box-shadow: 0 20px 30px -10px rgba(0,0,0,.12);
          z-index: 9998;
          animation: sf-megaSlide .18s ease;
        }
        .sf-megamenu__inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 24px 24px 20px;
        }
        .sf-megamenu__body {
          display: flex;
          align-items: flex-start;
        }
        .sf-megamenu__cards {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 175px;
          padding-right: 24px;
          flex-shrink: 0;
        }
        .sf-megamenu__card {
          display: block;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          color: #4a5568;
          text-decoration: none;
          transition: background .15s, color .15s;
          border-left: 3px solid transparent;
        }
        .sf-megamenu__card:hover { background: #f7fafc; color: #2b6cb0; }
        .sf-megamenu__card--active { background: #ebf8ff; color: #2b6cb0; border-left-color: #3182ce; }
        .sf-megamenu__vdiv {
          width: 1px;
          background: #e2e8f0;
          align-self: stretch;
          margin: 0 24px;
          flex-shrink: 0;
        }
        .sf-megamenu__items {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
          gap: 8px;
          align-content: start;
        }
        .sf-megamenu__item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border-radius: 8px;
          text-decoration: none;
          transition: background .15s;
        }
        .sf-megamenu__item:hover { background: #f7fafc; }
        .sf-megamenu__item-icon {
          width: 34px; height: 34px;
          background: rgba(255,123,123,.12);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .sf-megamenu__item-label { font-size: 13.5px; color: #4a5568; line-height: 1.3; }
        .sf-megamenu__featured { width: 260px; flex-shrink: 0; }
        .sf-megamenu__featured-img {
          width: 100%; border-radius: 10px; display: block; margin-bottom: 10px;
        }
        .sf-megamenu__featured-title { font-size: 15px; font-weight: 700; color: #2d3748; margin-bottom: 6px; }
        .sf-megamenu__featured-sub { font-size: 12.5px; color: #718096; line-height: 1.5; }
        .sf-megamenu__cta {
          display: block;
          margin-top: 18px;
          padding: 12px 20px;
          background: #edf2f7;
          border-radius: 10px;
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          color: #3182ce;
          text-decoration: none;
          transition: background .15s;
        }
        .sf-megamenu__cta:hover { background: #e2e8f0; }

        /* ── Mega overlay ── */
        .sf-mega-overlay {
          position: fixed;
          top: 64px; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,.4);
          z-index: 9997;
        }

        /* ════════════════════════════════════════
           MOBILE DRAWER (slides from LEFT)
        ════════════════════════════════════════ */
        .mob-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,.5);
          z-index: 10000;
          opacity: 0;
          transition: opacity .25s;
        }
        .mob-overlay--open { opacity: 1; }

        .mob-drawer {
          position: fixed;
          top: 0; left: 0; bottom: 0;
          width: min(85vw, 360px);
          background: #fff;
          z-index: 10001;
          display: flex;
          flex-direction: column;
          transform: translateX(-100%);
          transition: transform .28s cubic-bezier(.4,0,.2,1);
          box-shadow: 4px 0 24px rgba(0,0,0,.12);
          border-right: 1px solid #e2e8f0;
        }
        .mob-drawer--open { transform: translateX(0); }

        .mob-drawer__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid #e2e8f0;
          flex-shrink: 0;
        }
        .mob-drawer__close {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 6px;
          line-height: 0;
        }
        .mob-drawer__close:hover { background: #f7fafc; }

        .mob-drawer__body {
          flex: 1;
          overflow-y: auto;
          padding: 8px 0;
        }

        /* Nav links in drawer */
        .mob-navlink {
          display: block;
          padding: 13px 20px;
          font-size: 14px;
          font-weight: 600;
          color: #2d3748;
          text-decoration: none;
          transition: background .15s, color .15s;
        }
        .mob-navlink:hover { background: #f7fafc; color: #3182ce; }
        .mob-navlink--active { background: #ebf8ff; color: #3182ce; }

        /* Section accordion toggle */
        .mob-section-wrap { border-top: 1px solid #f0f0f0; }
        .mob-section__toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 13px 20px;
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 14px;
          font-weight: 700;
          color: #2d3748;
          text-align: left;
          transition: background .15s, color .15s;
        }
        .mob-section__toggle:hover { background: #f7fafc; }
        .mob-section__toggle--open { color: #3182ce; background: #ebf8ff; }

        /* Inner cards */
        .mob-section { padding: 4px 0 6px; }
        .mob-card { border-bottom: 1px solid #f7f7f7; }
        .mob-card__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 10px 20px 10px 32px;
          background: transparent;
          border: none;
          cursor: pointer;
        }
        .mob-card__title {
          font-size: 13.5px;
          font-weight: 600;
          color: #4a5568;
          text-decoration: none;
        }
        .mob-card__items {
          padding: 4px 20px 8px 48px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .mob-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 0;
          font-size: 13px;
          color: #4a5568;
          text-decoration: none;
          transition: color .15s;
        }
        .mob-item:hover { color: #3182ce; }
        .mob-item__icon {
          width: 26px; height: 26px;
          background: rgba(255,123,123,.12);
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        /* Footer: Login + Apply Now */
        .mob-drawer__footer {
          padding: 16px 20px;
          border-top: 1px solid #e2e8f0;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .mob-login-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 12px;
          font-size: 14px;
          font-weight: 700;
          color: #3182ce;
          border: 2px solid #3182ce;
          border-radius: 10px;
          text-decoration: none;
          transition: background .15s;
        }
        .mob-login-btn:hover { background: #ebf8ff; }
        .mob-apply-btn {
          display: block;
          width: 100%;
          padding: 13px;
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, #3182ce, #2c5282);
          border-radius: 10px;
          text-align: center;
          text-decoration: none;
          transition: opacity .15s;
        }
        .mob-apply-btn:hover { opacity: .92; }

        /* ════════════════════════════════════════
           RESPONSIVE BREAKPOINTS
        ════════════════════════════════════════ */
        @media (max-width: 1024px) {
          .sf-navlinks   { display: none; }
          .sf-cta-group  { display: none; }
          .sf-mob-actions { display: flex; }
          .sf-hamburger  { display: flex; }
          .sf-megamenu, .sf-mega-overlay { display: none !important; }
        }
        @media (max-width: 1024px) {
          .sf-mob-login-btn { display: none; }
        }
        @media (min-width: 1025px) {
          .mob-overlay, .mob-drawer { display: none !important; }
          .sf-mob-actions { display: none !important; }
        }
      `}</style>

      {/* ── Navbar ── */}
      <div className="sf-navbar" id="siteNavbar">
        <nav className="sf-nav">

          {/* Logo */}
          <a href="/" aria-label="PaisaCred Home" style={{ flexShrink: 0 }}>
            <LogoImg src={headerLogoUrl} />
          </a>

          {/* Desktop nav pills */}
          <div className="sf-navlinks">
            {Object.entries(NAV_DATA).map(([key, panel]) => (
              <button
                key={key}
                className={`sf-nav-pill${activeMega === key ? " sf-nav-pill--active" : ""}`}
                type="button"
                onMouseEnter={() => openMega(key)}
                onMouseLeave={scheduledClose}
              >
                {panel.label}
                <ChevronDown open={activeMega === key} />
              </button>
            ))}
            <a
              href="/blogs"
              className={`sf-nav-pill${isActive("/blogs") ? " sf-nav-pill--active" : ""}`}
            > 
              Blogs
            </a>
          </div>

          {/* Desktop CTA: Login + Apply Now */}
          <div className="sf-cta-group">
            <a
              href="https://lending-journey.PaisaCred.com/login"
              target="_blank"
              rel="noreferrer"
              className="sf-login-btn"
            >
              <LoginIcon size={15} />
              Login
            </a>
            <a
              href="https://lending-journey.PaisaCred.com/login"
              target="_blank"
              rel="noreferrer"
              className="sf-apply-btn"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile: Login + Apply Now + Hamburger */}
          <div className="sf-mob-actions">
            <a
              href="https://lending-journey.PaisaCred.com/login"
              target="_blank"
              rel="noreferrer"
              className="sf-mob-login-btn"
            >
              <LoginIcon size={13} />
              Login
            </a>
            <a
              href="https://lending-journey.PaisaCred.com/login"
              target="_blank"
              rel="noreferrer"
              className="sf-mob-apply-btn"
            >
              Apply Now
            </a>
            <button
              className="sf-hamburger"
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <line x1="3" y1="5"  x2="19" y2="5"  stroke="#2d3748" strokeWidth="2" strokeLinecap="round"/>
                <line x1="3" y1="11" x2="19" y2="11" stroke="#2d3748" strokeWidth="2" strokeLinecap="round"/>
                <line x1="3" y1="17" x2="19" y2="17" stroke="#2d3748" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </nav>

        {/* Desktop MegaMenu */}
        {activeMega && (
          <>
            <div className="sf-mega-overlay" onClick={() => setActiveMega(null)} />
            <MegaMenu
              panelKey={activeMega}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduledClose}
            />
          </>
        )}
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        headerLogoUrl={menuLogoUrl}
      />
    </>
  );
}