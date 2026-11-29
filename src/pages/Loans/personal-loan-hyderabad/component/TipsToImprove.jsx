import React, { useState } from 'react';

const tips = [
    { id: 0, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/TipsImages/creditScore.png", title: "Good CIBIL Score", description: "Most banks lend loans to customers who have a 700+ CIBIL score." },
    { id: 1, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/TipsImages/rupees.png", title: "Healthy Debt-to-Income Ratio", description: "Don't spend more than 50% of what you earn to maintain a good repayment capacity." },
    { id: 2, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/TipsImages/redMoney.png", title: "Manage Existing Debts", description: "Try to close other personal loans or pending credit card dues to improve approval chances." },
    { id: 3, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/TipsImages/handMobile.png", title: "Stable Job History", description: "Loan approval becomes easier if you have been working in the same organisation for around 1 year." }
];

const TipsToImprove = () => {
    const [activeTip, setActiveTip] = useState(0);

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
            <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10" id="tipstoImprove">
                <div className="mx-auto max-w-5xl">
                    {/* Section Header */}
                    <div className="text-center mb-8">
                        <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800">
                            Tips to Improve Personal Loan Approval Chances
                        </h2>
                        <p className="text-gray-500 text-sm mt-3 max-w-2xl mx-auto">
                            Follow these simple tips to increase your chances of loan approval
                        </p>
                    </div>

                    {/* Mobile View - Horizontal Scroll with Hidden Scrollbar */}
                    <div className="md:hidden overflow-x-auto overflow-y-hidden pb-4 -mx-4 px-4 no-scrollbar">
                        <div className="flex gap-4" style={{ scrollBehavior: 'smooth' }}>
                            {tips.map((tip) => (
                                <div key={tip.id} className="flex-shrink-0 w-[280px]">
                                    <div className="flex flex-col items-center border border-gray-200 rounded-2xl p-6 bg-white">
                                        <div className="w-24 h-24 mb-4 flex items-center justify-center">
                                            <img alt={tip.title} className="w-20 h-20 object-contain" src={tip.icon} />
                                        </div>
                                        <div className="flex flex-col items-center justify-center gap-2 text-center">
                                            <h3 className="text-lg font-semibold text-gray-800">{tip.title}</h3>
                                            <p className="text-sm text-gray-600 leading-relaxed">{tip.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Desktop View - 2 Column Grid */}
                    <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {tips.map((tip) => (
                            <div key={tip.id} className="flex gap-5 p-5 border border-gray-200 rounded-2xl bg-white">
                                <div className="shrink-0 w-20 h-20 flex items-center justify-center">
                                    <img alt={tip.title} className="w-16 h-16 object-contain" src={tip.icon} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-semibold flex items-center justify-center">
                                            {tip.id + 1}
                                        </span>
                                        <h3 className="text-[17px] font-semibold text-gray-800">
                                            {tip.title}
                                        </h3>
                                    </div>
                                    <p className="text-[14px] text-gray-600 leading-relaxed">
                                        {tip.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default TipsToImprove;