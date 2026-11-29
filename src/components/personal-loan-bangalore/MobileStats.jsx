import React from 'react';

const MobileStats = () => {
    const stats = [
        { value: '10 Lacs+', label: 'Customers Served', icon: 'https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/HandShake.svg' },
        { value: '4.7/5', label: 'Google Reviews', icon: 'https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/RatingStar.svg' },
        { value: '10,000+', label: 'Pincodes Serving', icon: 'https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/Bank.svg' },
        { value: '2000 Cr+', label: 'Loans Disbursed', icon: 'https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/Money.svg' }
    ];

    return (
        <div className="w-full lg:hidden lg:order-3">
            <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10">
                <div className="max-w-300 mx-auto flex flex-col gap-10">
                    <div className="lg:hidden mt-10">
                        <div className="bg-white border border-blue5 rounded-2xl p-4">
                            <div className="grid grid-cols-2 gap-4 relative">
                                {stats.map((stat, idx) => (
                                    <div key={idx} className={`relative flex flex-col items-center text-center ${idx % 2 === 0 ? 'pr-4' : 'pl-4'}`}>
                                        {idx % 2 === 0 && idx < 2 && <div className="absolute top-4 bottom-4 right-[-2px] w-px bg-blue1"></div>}
                                        <div className="mb-3 flex items-center justify-center"><img alt={stat.label} className="w-16 h-16" src={stat.icon} /></div>
                                        <h3 className="text-[20px] font-semibold text-gray5 mb-2">{stat.value}</h3>
                                        <p className="text-[14px] text-gray8">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MobileStats;