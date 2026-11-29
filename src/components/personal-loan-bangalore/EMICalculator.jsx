import React, { useState, useEffect, useRef } from 'react';

const EMICalculator = () => {
    const [selectedBank, setSelectedBank] = useState('HDFC Bank');
    const [loanAmount, setLoanAmount] = useState(4000000);
    const [interestRate, setInterestRate] = useState(10.5);
    const [loanTenure, setLoanTenure] = useState(10);
    const [tenureUnit, setTenureUnit] = useState('Yr');
    const [showBreakdown, setShowBreakdown] = useState(false);
    const calculatorRef = useRef(null);

    const banks = [
        { name: 'HDFC Bank', icon: 'hdfc-bank' },
        { name: 'ICICI Bank', icon: 'icici-bank' },
        { name: 'Axis Bank', icon: 'axis-bank' },
        { name: 'Kotak Mahindra Bank', icon: 'kotak-mahindra-bank' }
    ];

    const loanAmountPresets = [
        { value: 2000000, label: '20L' },
        { value: 4000000, label: '40L' },
        { value: 6000000, label: '60L' },
        { value: 8000000, label: '80L' },
        { value: 10000000, label: '1Cr' }
    ];

    // Scroll to calculator when component mounts (for hash navigation)
    useEffect(() => {
        if (window.location.hash === '#emiCalculator' && calculatorRef.current) {
            setTimeout(() => {
                calculatorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, []);

    // Format number with commas
    const formatNumber = (num) => {
        return num.toLocaleString('en-IN');
    };

    // Calculate EMI
    const calculateEMI = () => {
        let months = loanTenure;
        if (tenureUnit === 'Yr') {
            months = loanTenure * 12;
        }

        const principal = loanAmount;
        const ratePerMonth = interestRate / (12 * 100);
        const emi = principal * ratePerMonth * Math.pow(1 + ratePerMonth, months) / (Math.pow(1 + ratePerMonth, months) - 1);
        const totalAmount = emi * months;
        const totalInterest = totalAmount - principal;

        return {
            emi: Math.round(emi),
            totalInterest: Math.round(totalInterest),
            totalAmount: Math.round(totalAmount)
        };
    };

    const { emi, totalInterest, totalAmount } = calculateEMI();

    // Calculate slider percentages
    const loanAmountPercent = ((loanAmount - 100000) / (10000000 - 100000)) * 100;
    const interestRatePercent = ((interestRate - 8) / (30 - 8)) * 100;
    const tenurePercent = ((loanTenure - 1) / (20 - 1)) * 100;

    const fontStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');
    
    * {
      font-family: 'Montserrat', sans-serif;
    }
    
    .font-roboto {
      font-family: 'Roboto', sans-serif;
    }
    
    .scroll-bar-hide::-webkit-scrollbar {
      display: none;
    }
    
    .scroll-bar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    
    input[type="range"] {
      -webkit-appearance: none;
      appearance: none;
    }
    
    input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #0066FF;
      border: 3px solid white;
      box-shadow: 0 0 0 2px #0066FF;
      cursor: pointer;
    }
  `;

    return (
        <>
            <style>{fontStyle}</style>
            <div
                id="emiCalculator"
                ref={calculatorRef}
                className="w-full py-8 lg:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-white scroll-mt-24"
            >
                <div className="mx-auto max-w-7xl">
                    {/* Section Header */}
                    <div className="text-center mb-8 lg:mb-12">
                        <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800 mb-3">
                            Calculate Your Personal  Loan EMI Online
                        </h2>
                        <p className="text-gray-500 text-sm max-w-2xl mx-auto">
                            Plan your Personal  loan repayments with our easy-to-use EMI calculator. Adjust the sliders to find the perfect loan amount and tenure for your needs.
                        </p>
                    </div>



                    <div className="container max-w-[1146px] mx-auto lg:px-0">
                        <div className="border border-[#E4E4E3] rounded-[12px] lg:rounded-[24px] flex flex-col-reverse lg:flex-row mb-0">

                            {/* Left Section - Calculator Inputs */}
                            <div className="lg:p-6 p-4 lg:pb-6 bg-white lg:bg-[#F2F7FF] rounded-b-[12px] rounded-t-none lg:rounded-l-[24px] lg:rounded-r-none">
                                <h2 className="hidden lg:block text-md text-[#292B2E] font-semibold mb-6">Calculate your Personal  Loan EMI Online</h2>

                                {/* Bank Selection */}
                                <div className="mb-2 lg:mb-6 max-lg:mt-3">
                                    <p className="text-xs font-medium text-gray-600 mb-2 lg:mb-3">Select Your Bank</p>
                                    <div className="flex items-center gap-2 overflow-x-auto scroll-bar-hide max-w-[600px] pb-2">
                                        {banks.map((bank) => (
                                            <button
                                                key={bank.name}
                                                onClick={() => setSelectedBank(bank.name)}
                                                className={`px-3 min-w-max whitespace-nowrap py-[7px] border flex items-center gap-2 rounded-[28px] transition-all duration-200 ${selectedBank === bank.name
                                                    ? 'border-[#0066FF] bg-[#F2F7FF] text-[#0066FF]'
                                                    : 'border-[#D0D1D2] text-gray-600 bg-white'
                                                    }`}
                                            >
                                                <span className="logo-holder">
                                                    <div className={`w-[18px] h-[18px] rounded bg-${bank.name === 'HDFC Bank' ? 'blue-500' : 'gray-400'}`}></div>
                                                </span>
                                                <p className="text-xs font-medium">{bank.name}</p>
                                            </button>
                                        ))}
                                        <button className="px-3 py-[7px] bg-white border border-[#D0D1D2] text-gray-600 rounded-[28px] text-xs font-medium whitespace-nowrap flex gap-2 items-center min-w-max">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                            More
                                        </button>
                                    </div>
                                </div>

                                {/* Loan Amount Section */}
                                <div className="mb-4 lg:mb-6">
                                    <div className="lg:bg-white bg-[#F7F8FA] rounded-[8px] lg:rounded-xl p-4 lg:border lg:border-[#E4E4E3]">
                                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-4">
                                            <div className="flex-1 flex justify-between items-center lg:block">
                                                <label className="text-xs text-gray-500 font-medium mb-0 lg:mb-1 block">Enter Loan Amount</label>
                                                <div className="border-b border-[#D0D1D2]">
                                                    <div className="relative flex items-center rounded border border-[#D0D1D2] text-sm border-none p-0 h-auto lg:h-auto text-right lg:text-left w-[120px] lg:w-full max-lg:bg-[#F7F8FA]">
                                                        <span className="font-roboto font-medium">₹</span>
                                                        <input
                                                            className="w-full ml-1 bg-transparent outline-none text-gray-800 text-sm lg:text-base font-semibold"
                                                            type="text"
                                                            value={formatNumber(loanAmount)}
                                                            onChange={(e) => setLoanAmount(Number(e.target.value.replace(/,/g, '')))}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Preset Amount Buttons */}
                                            <div className="flex gap-2 lg:ml-4 overflow-x-auto w-full lg:w-auto mt-3 lg:mt-0 scroll-bar-hide pb-1">
                                                {loanAmountPresets.map((preset) => (
                                                    <button
                                                        key={preset.label}
                                                        onClick={() => setLoanAmount(preset.value)}
                                                        className={`px-3 lg:px-4 py-[5px] text-xs lg:text-xs font-medium rounded-[28px] transition-colors whitespace-nowrap ${loanAmount === preset.value
                                                            ? 'bg-[#F2F7FF] text-[#0066FF] border border-[#0066FF]'
                                                            : 'bg-white text-gray-600 hover:bg-gray-50 border border-[#D0D1D2]'
                                                            }`}
                                                    >
                                                        <span className="font-roboto">₹</span>{preset.label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Loan Amount Slider */}
                                        <div className="relative pt-2">
                                            <input
                                                type="range"
                                                min="100000"
                                                max="10000000"
                                                step="10000"
                                                value={loanAmount}
                                                onChange={(e) => setLoanAmount(Number(e.target.value))}
                                                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                                style={{
                                                    background: `linear-gradient(to right, #0066FF 0%, #0066FF ${loanAmountPercent}%, #E5E7EB ${loanAmountPercent}%, #E5E7EB 100%)`
                                                }}
                                            />
                                            <div className="flex justify-between items-center text-xs font-medium text-gray-400 mt-2">
                                                <span>₹1L</span>
                                                <span>₹1Cr</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Interest Rate and Tenure Row */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                                    {/* Interest Rate */}
                                    <div className="lg:bg-white bg-[#F7F8FA] rounded-[8px] lg:rounded-xl p-4 lg:border lg:border-[#E4E4E3]">
                                        <div className="flex justify-between items-center lg:block mb-4 lg:mb-0">
                                            <label className="text-xs text-gray-500 font-medium lg:mb-2 block">
                                                Rate of Interest <span className="text-[8px]">(Yearly %)</span>
                                            </label>
                                            <div className="border-b border-[#D0D1D2] lg:mb-4">
                                                <div className="relative flex items-center rounded border border-[#D0D1D2] text-base font-semibold border-none p-0 text-right lg:text-left w-[80px] lg:w-full max-lg:bg-[#F7F8FA]">
                                                    <input
                                                        className="w-full ml-1 bg-transparent outline-none text-gray-800 text-sm lg:text-base font-semibold"
                                                        type="number"
                                                        value={interestRate}
                                                        onChange={(e) => setInterestRate(Number(e.target.value))}
                                                        step="0.1"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Interest Rate Slider */}
                                        <div className="relative pt-2">
                                            <input
                                                type="range"
                                                min="8"
                                                max="30"
                                                step="0.1"
                                                value={interestRate}
                                                onChange={(e) => setInterestRate(Number(e.target.value))}
                                                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                                style={{
                                                    background: `linear-gradient(to right, #0066FF 0%, #0066FF ${interestRatePercent}%, #E5E7EB ${interestRatePercent}%, #E5E7EB 100%)`
                                                }}
                                            />
                                            <div className="flex justify-between items-center text-xs font-medium text-gray-400 mt-2">
                                                <span>8%</span>
                                                <span>30%</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Loan Tenure */}
                                    <div className="lg:bg-white bg-[#F7F8FA] rounded-[8px] lg:rounded-xl p-4 lg:border lg:border-[#E4E4E3]">
                                        <div className="flex justify-between items-center lg:block mb-4 lg:mb-0">
                                            <label className="text-xs text-gray-500 font-medium lg:mb-2 block">Loan Tenure</label>
                                            <div className="border-b border-[#D0D1D2] lg:mb-4 relative flex items-center gap-2 lg:block">
                                                <div className="relative flex items-center rounded border border-[#D0D1D2] text-sm border-none p-0 font-semibold text-right lg:text-left w-[120px] lg:w-[60px] max-lg:bg-[#F7F8FA]">
                                                    <input
                                                        className="w-full ml-1 bg-transparent outline-none text-gray-800 text-sm lg:text-base font-semibold"
                                                        type="number"
                                                        value={loanTenure}
                                                        onChange={(e) => setLoanTenure(Number(e.target.value))}
                                                    />
                                                </div>

                                                {/* Tenure Unit Toggle */}
                                                <div className="flex items-center justify-center gap-1 ml-0 lg:ml-4 absolute right-0 bottom-0 lg:bottom-1">
                                                    <button
                                                        onClick={() => setTenureUnit('Mo')}
                                                        className={`px-2.5 lg:px-4 py-1 lg:py-[5px] text-xs font-medium rounded-[32px] transition-all duration-200 ${tenureUnit === 'Mo'
                                                            ? 'border-[#0066FF] bg-[#F2F7FF] text-[#0066FF] border'
                                                            : 'border-[#D0D1D2] bg-white text-gray-600'
                                                            }`}
                                                    >
                                                        Mo
                                                    </button>
                                                    <button
                                                        onClick={() => setTenureUnit('Yr')}
                                                        className={`px-2.5 lg:px-4 py-1 lg:py-[5px] text-xs font-medium rounded-[32px] transition-all duration-200 ${tenureUnit === 'Yr'
                                                            ? 'border-[#0066FF] bg-[#F2F7FF] text-[#0066FF] border'
                                                            : 'border-[#D0D1D2] bg-white text-gray-600'
                                                            }`}
                                                    >
                                                        Yr
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Tenure Slider */}
                                        <div className="relative pt-2">
                                            <input
                                                type="range"
                                                min="1"
                                                max="20"
                                                step="1"
                                                value={loanTenure}
                                                onChange={(e) => setLoanTenure(Number(e.target.value))}
                                                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                                style={{
                                                    background: `linear-gradient(to right, #0066FF 0%, #0066FF ${tenurePercent}%, #E5E7EB ${tenurePercent}%, #E5E7EB 100%)`
                                                }}
                                            />
                                            <div className="flex justify-between items-center text-xs font-medium text-gray-400 mt-2">
                                                <span>1Y</span>
                                                <span>20Y</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Mobile Get Instant Loan Button */}
                                <div className="my-4 group lg:hidden">
                                    <a
                                        href="/apply-now"
                                        className="inline-flex items-center justify-center w-full bg-[#0066FF] text-white font-semibold py-3 px-6 rounded-full hover:bg-blue-700 transition-all duration-200"
                                    >
                                        Get Instant Loan
                                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="hidden lg:block relative" style={{ borderRight: '1px solid', borderImageSource: 'linear-gradient(rgba(0, 102, 255, 0) 0%, rgb(0, 102, 255) 50%, rgba(0, 102, 255, 0) 100%)', borderImageSlice: 1 }}>
                                <div className="absolute top-1/2 -right-1 translate-x-[50%] -translate-y-1/2 z-10">
                                    <svg width="10" height="20" viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 0 L10 10 L0 20" stroke="#0066FF" strokeWidth="1" fill="#F2F7FF"></path>
                                    </svg>
                                </div>
                            </div>

                            {/* Right Section - EMI Summary */}
                            <div className="w-full lg:w-[535px] border-[#E4E4E3] rounded-t-[12px] rounded-b-none lg:rounded-r-[24px] lg:rounded-l-none lg:p-8">
                                <div className="lg:border lg:border-[#D9E8FF] max-lg:bg-[#F2F7FF] lg:shadow-[0px_0px_8px_0px_#0000001F] rounded-t-[12px] lg:rounded-2xl relative mx-1 max-lg:pb-2">

                                    {/* Monthly EMI Header */}
                                    <div className="lg:rounded-t-[15px] lg:bg-[#F2F7FF] py-4 lg:py-5 mt-1 rounded-t-[11px] lg:mt-1 lg:mx-1 lg:mb-4 flex flex-col items-center">
                                        <h3 className="text-base lg:text-md font-medium text-gray-700 mb-2 text-center">Your Monthly EMI Payment</h3>
                                        <p className="text-xl lg:text-[40px] font-bold text-gray-800 flex justify-center gap-1">
                                            <span className="font-roboto font-medium">₹</span>{formatNumber(emi)}
                                        </p>
                                    </div>

                                    {/* Desktop Breakdown */}
                                    <div className="max-lg:hidden bg-white lg:bg-[#F7F8FA] rounded-[12px] p-4 lg:p-6 mx-4 lg:mx-6 lg:mb-8 transition-all duration-300">
                                        <div className="flex flex-col gap-3 lg:gap-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs lg:text-base text-gray-600">Principal Amount</span>
                                                <span className="text-xs lg:text-base text-gray-800 font-semibold">
                                                    <span className="font-roboto font-medium mr-1">₹</span>{formatNumber(loanAmount)}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs lg:text-base text-gray-600">Interest Amount</span>
                                                <span className="text-xs lg:text-base font-semibold text-gray-800">
                                                    <span className="font-roboto font-medium mr-1">₹</span>{formatNumber(totalInterest)}
                                                </span>
                                            </div>
                                            <div className="border-t border-gray-200 pt-3 lg:pt-4 border-dashed">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-xs lg:text-md font-semibold text-gray-800">Total Amount</span>
                                                    <span className="text-xs lg:text-md font-bold text-gray-800">
                                                        <span className="font-roboto font-semibold mr-1">₹</span>{formatNumber(totalAmount)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mobile View Breakdown Button */}
                                    <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 z-10 lg:hidden">
                                        <button
                                            onClick={() => setShowBreakdown(!showBreakdown)}
                                            className="bg-white border border-[#99C2FF] text-[#0066FF] text-xs font-medium px-3 py-1 rounded-full shadow-sm flex items-center gap-1 transition-colors"
                                        >
                                            View Breakdown
                                            <svg xmlns="http://www.w3.org/2000/svg" className={`w-3 h-3 transition-transform duration-200 ${showBreakdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Mobile Breakdown Content */}
                                    {showBreakdown && (
                                        <div className="lg:hidden bg-white rounded-[12px] p-4 mx-4 my-4 transition-all duration-300">
                                            <div className="flex flex-col gap-3">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-xs text-gray-600">Principal Amount</span>
                                                    <span className="text-xs text-gray-800 font-semibold">
                                                        <span className="font-roboto font-medium mr-1">₹</span>{formatNumber(loanAmount)}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-xs text-gray-600">Interest Amount</span>
                                                    <span className="text-xs font-semibold text-gray-800">
                                                        <span className="font-roboto font-medium mr-1">₹</span>{formatNumber(totalInterest)}
                                                    </span>
                                                </div>
                                                <div className="border-t border-gray-200 pt-3 border-dashed">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-xs font-semibold text-gray-800">Total Amount</span>
                                                        <span className="text-xs font-bold text-gray-800">
                                                            <span className="font-roboto font-semibold mr-1">₹</span>{formatNumber(totalAmount)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Desktop Get Instant Loan Button */}
                                    <div className="mx-4 my-4 lg:mx-6 lg:mb-6 lg:mt-0 hidden lg:block">
                                        <a
                                            href="/apply-now"
                                            className="inline-flex items-center justify-center w-full bg-[#0066FF] text-white font-semibold py-3 px-6 rounded-full hover:bg-blue-700 transition-all duration-200 group"
                                        >
                                            Get Instant Loan
                                            <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EMICalculator;