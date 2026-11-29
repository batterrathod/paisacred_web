import React from 'react';

const howToChooseTips = [
    { id: 1, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/meter.png", description: "Choose your priority first. Decide what matters most to you: loan amount, interest rate, EMI amount, loan tenure, or the bank." },
    { id: 2, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/cardCashLoop.png", description: "At PaisaCred, compare loan offers from 20+ RBI-regulated banks and NBFCs to select the best loan for yourself." },
    { id: 3, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/handCashWallet.png", description: "Every bank charges a processing fee ranging from 1% to 3%. Consider this while calculating your first EMI." },
    { id: 4, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/tickHandMobile.png", description: "Properly investigate the loan tenure after receiving the loan approval to ensure comfortable repayment." },
    { id: 5, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/meter3d.png", description: "Most loans offer flexibility to choose the EMI amount as per your needs and requirements." },
    { id: 6, icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/KeyAdvantages/greenCashInHand.png", description: "Ensure there are no hidden charges before signing any loan-related documents." }
];

const HowToChoose = () => {
    return (
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10">
            <div className="mx-auto max-w-300">
                <h2 className="text-center text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray5 mb-6 md:mb-10">How to Choose the Right Personal Loan</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-center justify-center">
                    {howToChooseTips.map((tip) => (
                        <div key={tip.id} className="flex gap-4 md:gap-6 items-center">
                            <div className="shrink-0 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex items-center justify-center"><img alt="" className="object-contain w-full h-full" src={tip.icon} /></div>
                            <div className="flex-1 flex flex-col gap-2"><p className="text-[14px] text-gray20 leading-relaxed">{tip.description}</p></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HowToChoose;