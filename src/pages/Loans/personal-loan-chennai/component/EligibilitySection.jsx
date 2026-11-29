import React from 'react';

const eligibilityCriteria = [
    { label: "Salaried Individual", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/CardIcons/PPCIcon10.svg" },
    { label: "A credit score above 700", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/CardIcons/PPCIcon7.svg" },
    { label: "Above 23 years and below 58 years", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/CardIcons/PPCIcon8.svg" },
    { label: "Minimum monthly income: ₹40,000 in metro cities, ₹30,000 in other cities", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/B&FImages/B&FCard2.svg" },
    { label: "Total work experience of at least 1 year", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/CardIcons/PPCIcon9.svg" }
];

const EligibilitySection = () => {
    return (
        <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10" id="eligibility">
            <div className="mx-auto max-w-300">
                <h2 className="text-center text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray5 mb-6">Who can Apply for <span className="text-primary">Personal Loan?</span></h2>
                <div className="rounded-2xl mt-10">
                    <div className="flex flex-wrap gap-6 md:gap-8 lg:gap-10 justify-around items-center">
                        {eligibilityCriteria.map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center justify-center gap-5 lg:gap-10 w-1/3 md:w-1/6">
                                <div className="shrink-0"><img alt={item.label} width="56" height="56" src={item.icon} /></div>
                                <p className="text-[14px] font-medium text-gray2 leading-tight">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EligibilitySection;