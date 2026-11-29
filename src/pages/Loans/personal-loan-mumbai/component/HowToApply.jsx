import React from 'react';

const steps = [
    { id: 1, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/HowtoApply/1step.svg", title: "Apply Online", description: "Scroll up. Fill in the basic details about your name, number, and work profile." },
    { id: 2, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/HowtoApply/2step.svg", title: "Share Basic Details", description: "Fill in your personal details. For example, your email, company name, and DOB." },
    { id: 3, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/HowtoApply/3step.svg", title: "Verify Eligibility", description: "Mention your credit score, PAN number, and salary-related information." },
    { id: 4, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/HowtoApply/5step.svg", title: "Compare & Choose", description: "Compare the offers from 20+ banks and NBFCs before applying for loans." },
    { id: 5, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/HowtoApply/4step.svg", title: "Upload Documents", description: "Organise all the documents, like the Aadhaar Card, PAN Card, residential proof, KYC details, and past 3 months' bank account statement." },
    { id: 6, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/HowtoApply/6step.svg", title: "Get Instant Approval", description: "After successful document verification, your loan will be approved and money will be credited to your bank account." }
];

const HowToApply = () => {
    // CSS to hide scrollbar
    const scrollbarHideStyle = `
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    `;

    return (
        <>
            <style>{scrollbarHideStyle}</style>
            <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10" id="howToApply">
                <div className="mx-auto max-w-7xl">
                    {/* Section Header */}
                    <div className="text-center mb-8">
                        <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800 mb-3">
                            Step-by-Step Process to Apply for Personal Loan
                        </h2>
                        <p className="text-[14px] text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            PaisaCredis a platform to offer personal loans quickly and efficiently without a difficult application process.
                            Our aim is to offer a hassle-free process so that no one has to wait for their dream to become a possibility.
                            Apply for a loan right away!
                        </p>
                    </div>

                    {/* Mobile View - Horizontal Scroll */}
                    <div className="md:hidden overflow-x-auto overflow-y-hidden pb-4 -mx-4 px-4 no-scrollbar">
                        <div className="flex gap-4" style={{ scrollBehavior: 'smooth' }}>
                            {steps.map((step) => (
                                <div key={step.id} className="flex-shrink-0 w-[85vw] bg-white rounded-2xl border border-gray-200 p-5">
                                    <div className="relative mb-4">
                                        <span className="text-[40px] text-blue-600/50 font-bold">0{step.id}</span>
                                        <div className="absolute bottom-1 left-1 w-8 h-8">
                                            <img alt={step.title} className="w-full h-full object-contain" src={step.icon} />
                                        </div>
                                    </div>
                                    <h3 className="text-[18px] font-semibold text-gray-800 mb-2">{step.title}</h3>
                                    <p className="text-[14px] text-gray-600 leading-relaxed">{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Grid - 3 Columns */}
                    <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {steps.map((step, index) => (
                            <div key={step.id} className="relative flex flex-col p-5 bg-white rounded-2xl border border-gray-200">
                                {/* Divider Line */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gray-300"></div>
                                )}

                                {/* Number and Icon */}
                                <div className="relative mb-4">
                                    <span className="text-[50px] text-blue-600/50 font-bold">0{step.id}</span>
                                    <div className="absolute bottom-1 left-1 w-8 h-8">
                                        <img alt={step.title} className="w-full h-full object-contain" src={step.icon} />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-[18px] font-semibold text-gray-800 mb-2">{step.title}</h3>
                                <p className="text-[14px] text-gray-600 leading-relaxed">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default HowToApply;