import React, { useState, useEffect, useRef } from "react";

// Safe location hook — works with or without react-router
function useSafePathname() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    // Listen for popstate (back/forward) and pushState
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return pathname;
}

const FALLBACK_LOGO =
  "https://res.cloudinary.com/dvsndenmu/image/upload/v1779538037/hf6dlefjphcnwqe9qpbt.png";

const ICON_MAP = {
  person: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/person.svg",
  document: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/document.svg",
  bank: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/bank.svg",
  briefcase: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/briefcase.svg",
  folder: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/folder.svg",
  building: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/building.svg",
  home: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/home.svg",
  people: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/people.svg",
  headset: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/headset.svg",
  book: "https://d2gvxogasgbiss.cloudfront.net/com/images/Header/book.svg",
};

const PRODUCT_ITEMS = {
  personalLoans: [
    { label: "Fresh Personal Loan", href: "/loans/Personal-Loan", icon: "person" },
    { label: "Personal Loan Consolidation", href: "/loans/personal-loans-personal", icon: "document" },
    { label: "Overdraft Personal Loan", href: "/loans/personal-loans-overdraft", icon: "bank" },
  ],
  businessLoans: [
    { label: "Fresh Business Loan", href: "/loans/business-loans", icon: "briefcase" },
    { label: "Business Loan Consolidation", href: "/business-loans-personal", icon: "folder" },
    { label: "Business Overdraft Loan", href: "/business-loans-overdraft", icon: "building" },
  ],
};

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: "home", isDropdown: false },
  { label: "Products", href: "#", icon: "products", isDropdown: true },
  { label: "About Us", href: "/about", icon: "people", isDropdown: false },
  { label: "Contact Us", href: "/contact-us", icon: "headset", isDropdown: false },
  { label: "Learning Center", href: "/Blog", icon: "book", isDropdown: false },
];

// ─── Logo fetcher ────────────────────────────────────────────────────────────
// Replace LOGO_API_URL with your real endpoint (relative URL works in prod).
// Expects: { success: bool, header_logo_url, menu_logo_url, light_logo_url, dark_logo_url }
const LOGO_API_URL = "http://localhost/web/get_logo.php";

async function fetchLogos() {
  const res = await fetch(LOGO_API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error(`Logo API ${res.status}`);
  return res.json();
}

// ─── Animated hamburger / close icon ─────────────────────────────────────────
function HamburgerIcon({ open }: { open: boolean }) {
  const bar =
    "block absolute h-0.5 w-6 bg-gray-800 transition-all duration-300 ease-in-out";
  return (
    <span className="relative inline-flex h-5 w-6 items-center">
      <span className={`${bar} ${open ? "top-2 rotate-45" : "top-0"}`} />
      <span className={`${bar} top-2 ${open ? "opacity-0 scale-x-0" : "opacity-100"}`} />
      <span className={`${bar} ${open ? "top-2 -rotate-45" : "top-4"}`} />
    </span>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function Header() {
  const pathname = useSafePathname();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

  const [headerLogoUrl, setHeaderLogoUrl] = useState(FALLBACK_LOGO);
  const [menuLogoUrl, setMenuLogoUrl] = useState(FALLBACK_LOGO);
  const [logoLoading, setLogoLoading] = useState(true);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // ── Logo fetch ──────────────────────────────────────────────────────────────
  useEffect(() => {
    fetchLogos()
      .then((data) => {
        if (data?.success) {
          if (data.header_logo_url) setHeaderLogoUrl(data.header_logo_url);
          if (data.menu_logo_url) setMenuLogoUrl(data.menu_logo_url);
        }
      })
      .catch(() => {/* silently fall back to default logos */})
      .finally(() => setLogoLoading(false));
  }, []);

  // ── Close desktop dropdown on outside click ─────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Close mobile drawer on outside click ───────────────────────────────────
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handler = (e: MouseEvent) => {
      if (mobileNavRef.current && !mobileNavRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isMobileMenuOpen]);

  // ── Body scroll lock ────────────────────────────────────────────────────────
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  // ── Hover delay for desktop dropdown (prevents flicker) ────────────────────
  const handleDropdownEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsProductsOpen(true);
  };
  const handleDropdownLeave = () => {
    closeTimerRef.current = setTimeout(() => setIsProductsOpen(false), 120);
  };

  // ── Active link ─────────────────────────────────────────────────────────────
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // ── Logo component ──────────────────────────────────────────────────────────
  const LogoImg = ({ src, className, width = 200, height = 50 }: { src: string; className?: string; width?: number; height?: number }) => (
    logoLoading ? (
      <div className="h-10 w-44 animate-pulse rounded bg-gray-200" />
    ) : (
      <img
        src={src}
        alt="PaisaCredlogo"
        width={width}
        height={height}
        className={className}
        onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK_LOGO; }}
      />
    )
  );

  return (
    <>
      {/* ── Global styles ─────────────────────────────────────────────────── */}
      <style>{`
        body { padding-top: 65px; }
        html { scroll-behavior: smooth; }
        * { scroll-margin-top: 80px; }
      `}</style>

      {/* ── Header bar with white background and no shadows ────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-[9999] bg-white"
        style={{
          borderBottom: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:px-8 lg:px-12 xl:px-0">

          {/* Logo */}
          <a href="/" className="flex flex-shrink-0 items-center gap-2">
            {/* Desktop */}
            <span className="hidden lg:block">
              <LogoImg src={headerLogoUrl} className="h-auto w-[160px] object-contain sm:w-[180px] lg:w-[220px]" />
            </span>
            {/* Mobile */}
            <span className="lg:hidden">
              <LogoImg src={menuLogoUrl} className="h-auto w-[140px] object-contain sm:w-[160px]" width={180} height={45} />
            </span>
          </a>

          {/* ── Desktop nav with black text ───────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[15px] xl:text-[16px]">
            {NAV_ITEMS.map((item) =>
              item.isDropdown ? (
                /* Products dropdown */
                <div
                  key="products"
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isProductsOpen}
                    className="flex items-center gap-1 whitespace-nowrap text-gray-700 transition hover:text-blue-600"
                  >
                    {item.label}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className={`ml-0.5 h-4 w-4 text-gray-600 transition-transform duration-200 ${isProductsOpen ? "rotate-180" : ""}`}
                    >
                      <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                    </svg>
                  </button>

                  {/* Dropdown panel - no shadow */}
                  {isProductsOpen && (
                    <div
                      className="absolute left-1/2 top-full mt-2 w-[800px] -translate-x-1/2 rounded-2xl bg-white border border-gray-200"
                      style={{ zIndex: 99999 }}
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      <div className="p-6">
                        <div className="grid grid-cols-2 gap-8">
                          {/* Left: loan lists */}
                          <div>
                            {[
                              { title: "Personal Loan", items: PRODUCT_ITEMS.personalLoans },
                              { title: "Business Loan", items: PRODUCT_ITEMS.businessLoans },
                            ].map(({ title, items }) => (
                              <div key={title} className="mb-6 last:mb-0">
                                <h3 className="mb-3 border-b-2 border-gray-200 pb-2 text-sm font-bold uppercase tracking-wider text-gray-800">
                                  {title}
                                </h3>
                                <ul className="space-y-1">
                                  {items.map((loan) => (
                                    <li key={loan.href}>
                                      <a
                                        href={loan.href}
                                        onClick={() => setIsProductsOpen(false)}
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                                      >
                                        <img src={ICON_MAP[loan.icon]} alt="" aria-hidden="true" width={18} height={18} className="h-4 w-4 opacity-60" />
                                        {loan.label}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>

                          {/* Right: promo card - no shadow */}
                          <div className="flex flex-col justify-between rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-5">
                            <div>
                              <p className="text-lg font-bold text-gray-800">Get Loan Consolidation</p>
                              <p className="mt-1 text-2xl font-extrabold text-blue-700">Save up to 50% on EMIs</p>
                              <a
                                href="/loan-consolidation"
                                onClick={() => setIsProductsOpen(false)}
                                className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                              >
                                Check Eligibility →
                              </a>
                              <p className="mt-3 text-xs text-gray-500">*T&C apply. Consolidate multiple loans into one lower EMI.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap transition ${isActive(item.href)
                    ? "font-bold text-blue-600 underline decoration-2 underline-offset-8"
                    : "text-gray-700 hover:text-blue-600"
                    }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* Desktop CTA Buttons - Apply Now + Login - no shadows */}
          <div className="hidden flex-shrink-0 items-center gap-4 lg:flex">
            {/* Login Button */}
            <a
              href="/login"
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-blue-600 bg-transparent px-5 py-2.5 text-[14px] font-medium text-blue-600 transition-all duration-200 hover:bg-blue-50 active:scale-[0.98]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
              </svg>
              Login
            </a>
            {/* Apply Now Button */}
            <a
              href="/apply-now"
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-blue-600 px-5 py-2.5 text-[14px] font-medium text-white transition-all duration-200 hover:bg-blue-700 active:scale-[0.98]"
            >
              Apply Now
              <img src="https://d2gvxogasgbiss.cloudfront.net/com/images/whiteArrow.svg" alt="" aria-hidden="true" width={18} height={18} />
            </a>
          </div>

          {/* Mobile Right Section: Apply Now Button + Login + Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Mobile Login Button */}
            <a
              href="/login"
              className="flex items-center justify-center gap-1 whitespace-nowrap rounded-full border border-blue-600 bg-transparent px-2 py-1.5 text-[11px] font-medium text-blue-600 transition-all duration-200 hover:bg-blue-50 sm:px-3 sm:py-1.5 sm:text-[12px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-3 h-3 sm:w-3.5 sm:h-3.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
              </svg>
              Login
            </a>

            {/* Mobile Apply Now Button */}
            <a
              href="/apply-now"
              className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-blue-600 px-3 py-1.5 text-[11px] font-medium text-white transition-all duration-200 hover:bg-blue-700 active:scale-[0.98] sm:px-4 sm:py-2 sm:text-[12px]"
            >
              Apply Now
              <img src="https://d2gvxogasgbiss.cloudfront.net/com/images/whiteArrow.svg" alt="" aria-hidden="true" width={14} height={14} className="sm:w-4 sm:h-4" />
            </a>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="flex items-center justify-center rounded-lg p-2 transition hover:bg-gray-100"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <HamburgerIcon open={isMobileMenuOpen} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile overlay ────────────────────────────────────────────────── */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile drawer - no shadow ────────────────────────────────────── */}
      <div
        ref={mobileNavRef}
        className={`fixed left-0 top-0 z-50 flex h-full w-80 flex-col bg-white border-r border-gray-100 transition-transform duration-300 ease-in-out sm:w-96 lg:hidden ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        aria-hidden={!isMobileMenuOpen}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-gray-100 py-5 pr-5">
          <a href="/" className="px-4 py-2" onClick={() => setIsMobileMenuOpen(false)}>
            <LogoImg src={menuLogoUrl} className="h-auto w-[150px] object-contain sm:w-[170px]" width={180} height={45} />
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-blue-600"
            aria-label="Close menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex flex-1 flex-col overflow-y-auto">

          {/* Home */}
          <a
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-3 px-5 py-3 transition ${isActive("/") ? "bg-blue-50" : "hover:bg-blue-50"}`}
          >
            <img src={ICON_MAP.home} alt="" aria-hidden="true" width={20} height={20} className="h-5 w-5" />
            <span className={`text-sm ${isActive("/") ? "font-bold text-blue-600" : "text-gray-700"}`}>Home</span>
          </a>

          <div className="my-1 border-t border-gray-200" />

          {/* Products accordion */}
          <div className="my-3 px-5">
            <button
              type="button"
              onClick={() => setIsMobileProductsOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-full bg-blue-50 px-3 py-2 transition hover:bg-blue-100"
              aria-expanded={isMobileProductsOpen}
            >
              <span className="text-[12px] font-semibold text-blue-600">Explore Products</span>
              <svg
                className={`h-4 w-4 transition-transform duration-200 ${isMobileProductsOpen ? "rotate-180" : ""}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isMobileProductsOpen && (
              <div className="mt-3 space-y-1">
                {[
                  { title: "Personal Loan", items: PRODUCT_ITEMS.personalLoans },
                  { title: "Business Loan", items: PRODUCT_ITEMS.businessLoans },
                ].map(({ title, items }) => (
                  <div key={title} className="mb-3">
                    <h4 className="mb-2 px-2 text-xs font-bold uppercase text-gray-500">{title}</h4>
                    {items.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition hover:bg-blue-50"
                      >
                        <img src={ICON_MAP[item.icon]} alt="" aria-hidden="true" width={20} height={20} className="h-5 w-5" />
                        <span className="text-sm text-gray-700 hover:text-blue-600">{item.label}</span>
                      </a>
                    ))}
                  </div>
                ))}

                <div className="mt-4 rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-3">
                  <p className="text-sm font-bold text-gray-800">Get Loan Consolidation</p>
                  <p className="text-lg font-extrabold text-blue-700">Save up to 50% on EMIs</p>
                  <a
                    href="/loan-consolidation"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="mt-2 inline-block rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Check Eligibility →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Rest of nav items */}
          {NAV_ITEMS.slice(2).map((item) => (
            <React.Fragment key={item.href}>
              <div className="my-1 border-t border-gray-200" />
              <a
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-5 py-3 transition ${isActive(item.href) ? "bg-blue-50" : "hover:bg-blue-50"}`}
              >
                <img src={ICON_MAP[item.icon]} alt="" aria-hidden="true" width={20} height={20} className="h-5 w-5" />
                <span className={`text-sm ${isActive(item.href) ? "font-bold text-blue-600" : "text-gray-700"}`}>{item.label}</span>
              </a>
            </React.Fragment>
          ))}

          <div className="my-1 mb-5 border-t border-gray-200" />

          {/* Mobile Login CTA */}
          <div className="mx-5 mb-3">
            <a
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-blue-600 bg-transparent px-4 py-2.5 text-[14px] font-medium text-blue-600 transition hover:bg-blue-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
              </svg>
              Login
            </a>
          </div>

          {/* Bottom CTA card - no shadow */}
          <div className="mx-5 mb-3 mt-auto rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1">
                <h3 className="mb-1 text-[14px] font-semibold text-gray-800">
                  Get Personal Loan Starting{" "}
                  <span className="font-bold text-blue-600">@9.99% p.a</span>
                </h3>
                <a
                  href="/apply-now"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-[12px] font-medium text-white transition hover:bg-blue-700"
                >
                  Apply Now
                  <img src="https://d2gvxogasgbiss.cloudfront.net/com/images/whiteArrow.svg" alt="" aria-hidden="true" width={16} height={16} />
                </a>
              </div>
              <img
                src="https://d2gvxogasgbiss.cloudfront.net/com/images/moneyBag.svg"
                alt=""
                aria-hidden="true"
                width={100}
                height={100}
                className="h-20 w-20 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}