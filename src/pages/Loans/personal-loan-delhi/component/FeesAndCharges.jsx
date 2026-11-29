import React from 'react';

const feesData = [
    { label: 'Interest Rate', value: '9.99%* p.a. onwards' },
    { label: 'Tenure', value: '12 – 72 months' },
    { label: 'Loan Amount', value: 'up to ₹50 Lakh' },
    { label: 'Loan Processing Fees', value: 'Up to 3% plus applicable taxes' },
    { label: 'Hidden Charges', value: 'NA' },
    { label: 'Stamp Duty', value: 'At actuals (as per state)' }
];

const FeesAndCharges = () => {
    return (
        <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10" id="highlight">
            <div className="mx-auto max-w-3xl">
                {/* Section Header */}
                <div className="text-center mb-8 md:mb-10">
                    <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800">
                        Personal Loan Fees and Other Charges
                    </h2>
                    <p className="text-gray-500 text-sm mt-3">
                        Understanding the costs associated with your personal loan
                    </p>
                </div>

                {/* Fees Table */}
                <div className="rounded-2xl border border-blue-200 overflow-hidden shadow-sm">
                    {feesData.map((item, idx) => (
                        <div
                            key={idx}
                            className={`flex items-center justify-between px-5 sm:px-8 py-4 ${idx % 2 === 0 ? 'bg-white' : 'bg-blue-50/30'
                                } ${idx === 0 ? 'border-b border-blue-100' : ''} ${idx === feesData.length - 1 ? '' : 'border-b border-blue-100'}`}
                        >
                            <span className="w-1/2 text-[14px] font-semibold text-gray-700">
                                {item.label}
                            </span>
                            <span className="w-1/2 text-[14px] font-medium text-gray-600 text-right">
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Note */}
                <p className="text-xs text-gray-400 text-center mt-4">
                    *Terms and conditions apply. Please read the fine print before applying.
                </p>
            </div>
        </section>
    );
};

export default FeesAndCharges;