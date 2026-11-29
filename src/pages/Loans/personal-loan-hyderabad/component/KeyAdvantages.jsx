import React from 'react';

const keyAdvantages = [
    { id: 1, description: "You don't need to have gold assets, property, or any other security.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/cashInHand.png", border: "border-lightYellow2", background: "bg-lightYellow2/20" },
    { id: 2, description: "You don't need a guarantor to vouch for you.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/documentTick.png", border: "border-lightGreen5", background: "bg-green2/20" },
    { id: 3, description: "The online process makes it very easy for you to apply.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/squareTick.png", border: "border-faintBlue12", background: "bg-purple1/20" },
    { id: 4, description: "Loan approvals are quick because of PaisaCred's quick call support.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/documentWallet.png", border: "border-faintBlue5", background: "bg-faintBlue8/20" },
    { id: 5, description: "You can customise your loan tenure.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/moneyIn2Hands.png", border: "border-lightRed1", background: "bg-red1/20" },
    { id: 6, description: "The EMI date and EMI amount is decided by you.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/bluePercentage.png", border: "border-orange1", background: "bg-orange1/20" },
    { id: 7, description: "Use this loan amount for any need or requirement.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/empLaptop.png", border: "border-lightPurple1", background: "bg-lightPurple1/20" },
    { id: 8, description: "Option to consolidate multiple debts for easier management.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/redMoneyBag.png", border: "border-cyan1", background: "bg-cyan1/20" },
    { id: 9, description: "Helps improve credit score with timely repayments", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/meter.png", border: "border-lightGreen6", background: "bg-lightGreen6/20" }
];

const KeyAdvantages = () => {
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
            <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-8 lg:mt-12">
                <div className="mx-auto max-w-7xl">
                    {/* Section Header */}
                    <div className="text-center mb-8 md:mb-10">
                        <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800">
                            Key Advantages of Personal Loan
                        </h2>
                        <p className="text-gray-500 text-sm mt-3 max-w-2xl mx-auto">
                            Discover the benefits of choosing a personal loan for your financial needs
                        </p>
                    </div>

                    {/* Desktop Grid - 3 Columns */}
                    <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {keyAdvantages.map((advantage) => (
                            <div
                                key={advantage.id}
                                className={`group w-full border ${advantage.border} rounded-2xl p-6 ${advantage.background} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-20 h-20 mb-4 flex items-center justify-center">
                                        <img alt="" className="w-16 h-16 object-contain" src={advantage.image} />
                                    </div>
                                    <p className="text-[15px] text-gray-700 font-medium leading-relaxed">
                                        {advantage.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Tablet View - 2 Columns */}
                    <div className="hidden md:grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-6">
                        {keyAdvantages.map((advantage) => (
                            <div
                                key={advantage.id}
                                className={`group w-full border ${advantage.border} rounded-2xl p-5 ${advantage.background} hover:shadow-lg transition-all duration-300`}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-16 h-16 mb-3 flex items-center justify-center">
                                        <img alt="" className="w-12 h-12 object-contain" src={advantage.image} />
                                    </div>
                                    <p className="text-[14px] text-gray-700 font-medium leading-relaxed">
                                        {advantage.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile View - Horizontal Scroll with Hidden Scrollbar */}
                    <div className="md:hidden overflow-x-auto overflow-y-hidden pb-4 -mx-4 px-4 no-scrollbar">
                        <div className="flex gap-4" style={{ scrollBehavior: 'smooth' }}>
                            {keyAdvantages.map((advantage) => (
                                <div
                                    key={advantage.id}
                                    className={`flex-shrink-0 w-[280px] border ${advantage.border} rounded-2xl p-5 ${advantage.background} hover:shadow-lg transition-all duration-300`}
                                >
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 mb-3 flex items-center justify-center">
                                            <img alt="" className="w-12 h-12 object-contain" src={advantage.image} />
                                        </div>
                                        <p className="text-[13px] text-gray-700 font-medium leading-relaxed">
                                            {advantage.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default KeyAdvantages;