import React from 'react';
import { ArrowRight } from 'lucide-react';

const EMICalculators: React.FC = () => {
  const fontStyle = `
        
      `;

  return (
    <>
      <style>{fontStyle}</style>
      <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 xl:pt-18 pt-[30px] pb-12 bg-white">
        <div className="mx-auto max-w-7xl">
          {/* Header Section */}
          <div className="text-center mb-10">
            <h2
              className="text-[22px] font-semibold text-gray-800 sm:text-[24px] md:text-[28px]"
              style={{ fontFamily: "Montserrat, sans-serif", color: '#1a2c4e' }}
            >
              PaisaCred EMI Calculators
            </h2>
            <p
              className="mt-3 text-[14px] text-gray-500"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Easily compare, plan, and manage your personal or loans consolidation loans.
            </p>
          </div>

          {/* Calculator Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

            {/* EMI Savings Calculator - Green Card */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-green-400 bg-green-50 h-50 lg:h-65">
              <div className="flex h-full items-center">
                {/* Left Content */}
                <div className="pl-4 py-3 lg:py-6 w-1/2">
                  <div className="mb-6">
                    <h3
                      className="text-[18px] font-bold text-green-800 leading-tight"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      EMI Savings Calculator
                    </h3>
                  </div>
                  <a
                    href="/emi-savings-calculator"
                    className="inline-flex items-center justify-center gap-2 lg:gap-4 bg-green-600 text-white rounded-full px-3 md:px-6 py-3 text-[13px] font-medium hover:bg-green-700 transition-colors md:text-[16px]"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Check now
                    <div className="flex items-center justify-center">
                      <ArrowRight size={18} className="text-white" />
                    </div>
                  </a>
                </div>

                {/* Right Images */}
                <div className="relative flex-1 h-full flex items-end justify-end w-1/2">
                  <div className="absolute -right-5 lg:right-0 bottom-0">
                    <img
                      alt="Calculator"
                      loading="lazy"
                      className="object-contain lg:w-[215px] w-35"
                      src="https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Calculator/greenCalIcon.svg"
                      style={{ color: 'transparent' }}
                    />
                  </div>
                  <div className="relative z-10 flex items-end justify-end mr-5 lg:mr-20 lg:-bottom-2">
                    <img
                      alt="Money Bag and Banknotes"
                      loading="lazy"
                      className="object-contain lg:w-55 lg:h-40 w-[150px]"
                      src="https://d2gvxogasgbiss.cloudfront.net/com/images/bagWithMoney.svg"
                      style={{ color: 'transparent' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Loan EMI Calculator - Blue Card */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-blue-400 bg-blue-50 h-50 lg:h-65">
              <div className="flex h-full items-center">
                {/* Left Content */}
                <div className="pl-4 py-3 w-1/2">
                  <div className="mb-6">
                    <h3
                      className="text-[18px] font-bold text-blue-600 leading-tight"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      Personal Loan
                    </h3>
                    <h3
                      className="text-[18px] font-bold text-blue-600 leading-tight"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      EMI Calculator
                    </h3>
                  </div>
                  <a
                    href="/personal-loan-emi-calculator"
                    className="inline-flex items-center justify-center gap-2 lg:gap-4 bg-blue-600 text-white rounded-full px-3 md:px-6 py-3 text-[13px] font-medium hover:bg-blue-700 transition-colors w-fit md:text-[16px]"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Check now
                    <div className="flex items-center justify-center">
                      <ArrowRight size={18} className="text-white" />
                    </div>
                  </a>
                </div>

                {/* Right Images */}
                <div className="relative flex-1 h-full flex items-end justify-end">
                  <div className="absolute -right-5 lg:right-0 bottom-0">
                    <img
                      alt="Calculator"
                      loading="lazy"
                      className="object-contain lg:w-[215px] w-35"
                      src="https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Calculator/blueCalIcon.svg"
                      style={{ color: 'transparent' }}
                    />
                  </div>
                  <div className="relative z-10 flex items-end justify-end mr-5 lg:mr-20">
                    <img
                      alt="Houses on Coin Stacks"
                      loading="lazy"
                      className="object-contain lg:w-[198px] w-35"
                      src="https://d2gvxogasgbiss.cloudfront.net/com/images/HomePage/Calculator/PLCalIcon.svg"
                      style={{ color: 'transparent' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EMICalculators;