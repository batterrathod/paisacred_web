import React, { useState, useEffect } from 'react';

const features = [
    { id: "minimal-rejection", title: "Minimal Rejection", description: "Fill in all the details, and our loan experts will get in touch with you to make sure you have minimal chances of loan rejection.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/GreenTick.svg" },
    { id: "online-process", title: "Online Process", description: "Don't visit one bank after another; just fill up the form, and our trained customer support executive will assist you.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/B&FImages/B&FCard10.svg" },
    { id: "minimal-documentation", title: "Minimal Documentation", description: "At PaisaCred, we ask for only 6–7 basic documents to help you get the best loan offer.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/property.svg" },
    { id: "loan-without-security", title: "Loan Without Security", description: "You don't need to keep your family-owned gold, house, or any other asset to borrow a personal loan.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/moneyHand.svg" },
    { id: "best-loan-offer", title: "Best Loan Offer", description: "Apply and compare offers from 20+ banks and NBFCs to choose the best personal loan offer.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/percentageCoin.svg" },
    { id: "customised-payments", title: "Customised Payments", description: "Decide your repayment tenure as per your comfort, ranging from 12 months to 72 months.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/calendar.svg" },
    { id: "loan-as-per-requirement", title: "Loan As Per Requirement", description: "Apply for a loan amount as low as ₹1 lakh or as high as ₹50 lakhs based on your needs.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/revertArrowLoop.svg" },
    { id: "no-wait-loans", title: "No-Wait Loans", description: "After loan approval, the amount is credited to your bank account in no time.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/threeNodes.svg" },
    { id: "multiple-uses", title: "Multiple Uses", description: "Use the loan amount to pay bills, wedding expenses, or handle any emergency needs.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/callPerson.svg" },
    { id: "flexible-emi", title: "Flexible EMI", description: "Choose an EMI date that suits your convenience for stress-free repayments.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/calendar.svg" },
    { id: "lowest-interest-rates", title: "Lowest Interest Rates", description: "Compare offers from 20+ RBI-regulated banks and NBFCs to get the lowest interest rate.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/percentageCoin.svg" },
    { id: "easy-document-verification", title: "Easy Document Verification", description: "Our loan experts guide you step by step through a quick and easy document verification process.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/property.svg" },
    { id: "loan-up-to-50-lakhs", title: "Loan Up To ₹50 Lakhs", description: "Even without owning gold or property, you can easily apply for a loan up to ₹50 lakh.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/moneyHand.svg" },
    { id: "privacy", title: "Privacy", description: "Your personal data is never shared with third-party apps or entities. We follow a strict customer-first approach.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/revertArrowLoop.svg" },
    { id: "free-guidance", title: "Free Guidance", description: "After submitting the form, our loan expert guides you throughout the process to ensure easy approval.", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/CardIcons/callPerson.svg" }
];

// Duplicate features for infinite loop
const infiniteFeatures = [...features, ...features, ...features];

const FeaturesBenefits = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoSliding, setIsAutoSliding] = useState(true);
    const [slidesToShow, setSlidesToShow] = useState(3);
    const [isMobile, setIsMobile] = useState(false);

    // Handle responsive
    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            if (window.innerWidth < 768) {
                setSlidesToShow(1);
            } else if (window.innerWidth < 1024) {
                setSlidesToShow(2);
            } else {
                setSlidesToShow(3);
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Auto-slide functionality
    useEffect(() => {
        if (!isAutoSliding) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => {
                const newIndex = prev + 1;
                if (newIndex >= features.length) {
                    return 0;
                }
                return newIndex;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoSliding]);

    const handlePrev = () => {
        setIsAutoSliding(false);
        setActiveIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1));
        setTimeout(() => setIsAutoSliding(true), 10000);
    };

    const handleNext = () => {
        setIsAutoSliding(false);
        setActiveIndex((prev) => (prev + 1) % features.length);
        setTimeout(() => setIsAutoSliding(true), 10000);
    };

    const cardWidth = 100 / slidesToShow;
    const gapWidth = 20;
    const transformValue = -((activeIndex * (cardWidth + (gapWidth * slidesToShow / 100))) + (activeIndex * (gapWidth / slidesToShow)));

    return (
        <div id="features">
            <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-center md:flex-1 md:text-center">Features &amp; Benefits of Personal Loan</h2>
                        <div className="hidden md:flex items-center justify-end gap-3">
                            <button type="button" onClick={handlePrev} className="flex h-12 w-12 items-center justify-center rounded-full border text-lg transition hover:-translate-y-0.5 hover:bg-opacity-10 active:bg-primary active:bg-opacity-20 border-primary">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 6L8 12L14 18" stroke="#053cc9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                            </button>
                            <button type="button" onClick={handleNext} className="flex h-12 w-12 items-center justify-center rounded-full border text-lg transition hover:-translate-y-0.5 hover:bg-opacity-10 active:bg-primary active:bg-opacity-20 border-primary">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 6L16 12L10 18" stroke="#053cc9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                            </button>
                        </div>
                    </div>

                    {/* Auto-slide Indicator */}
                    {isAutoSliding && !isMobile && (
                        <div className="text-center mt-4 mb-2">
                            <div className="inline-flex items-center gap-2 text-xs text-gray-400">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                <span>Auto-sliding</span>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 overflow-hidden" aria-live="polite">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{
                                gap: '20px',
                                transform: `translateX(${transformValue}%)`
                            }}
                        >
                            {infiniteFeatures.map((feature, idx) => (
                                <article
                                    key={idx}
                                    className="rounded-2xl border border-gray-200 py-8 px-6 hover:shadow-[0_0_16px_0_#053cc933] hover:border-primary/60 transition-all duration-300 flex-shrink-0 bg-white"
                                    style={{ width: `calc(${cardWidth}% - ${(slidesToShow - 1) * 20 / slidesToShow}px)` }}
                                >
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl">
                                        <img alt={feature.title} className="w-8 h-8 object-contain" src={feature.icon} />
                                    </div>
                                    <h3 className="text-[16px] font-semibold lg:font-bold text-gray-800 mb-2">{feature.title}</h3>
                                    <p className="mt-2 text-[14px] text-gray-600 leading-relaxed">{feature.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Dots Indicator - Responsive */}
                    <div className="flex justify-center gap-2 mt-8">
                        {features.slice(0, isMobile ? 5 : 8).map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    setIsAutoSliding(false);
                                    setActiveIndex(idx);
                                    setTimeout(() => setIsAutoSliding(true), 10000);
                                }}
                                className={`h-2 rounded-full transition-all duration-300 ${idx === activeIndex
                                    ? 'w-8 bg-blue-600'
                                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FeaturesBenefits;