import React from 'react';

const InterestRateSection = () => {
    return (
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10 relative">
            <div className="max-w-300 mx-auto flex flex-col lg:flex-row gap-2 lg:gap-8">
                <div className="flex flex-col gap-6 md:gap-8 w-full lg:w-[55%]">
                    <h2 className="text-center lg:text-left text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray5 mb-2">Personal Loan Interest Rate</h2>
                    <div className="rounded-2xl">
                        <p className="text-[14px] text-gray8 lg:text-gray2 text-left leading-relaxed">
                            <span>Banks often charge an interest rate on the loan amount for their services. The interest rate on a personal loan differs based on your monthly income, the company that you work for, assets that you own, total liquid savings, and, most importantly, your CIBIL score.</span><br /><br />
                            <span>To get a low interest rate, it is important to have a CIBIL score of 700+. At PaisaCred, you can get an interest rate as low as 9.99%.</span>
                        </p>
                    </div>
                </div>
                <div className="relative mt-6 lg:mt-0 w-full lg:w-[45%] min-h-[200px] tablet:min-h-[350px]">
                    <img alt="Image" className="object-contain object-bottom rounded-2xl w-full h-auto" src="https://d2gvxogasgbiss.cloudfront.net/com/images/OrganicPage/interestRate.png" />
                </div>
            </div>
        </div>
    );
};

export default InterestRateSection;