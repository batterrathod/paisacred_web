import React from 'react';

const cities = [
    { id: 1, name: "Delhi", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/delhiICON.svg", link: "/personal-loan-delhi" },
    { id: 2, name: "Mumbai", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/mumbaiICON.svg", link: "/personal-loan-mumbai" },
    { id: 3, name: "Chennai", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/chennaiICON.svg", link: "/personal-loan-chennai" },
    { id: 4, name: "Kolkata", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/kolkataICON.svg", link: "/personal-loan-kolkata" },
    { id: 5, name: "Hyderabad", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/hyderabadICON.svg", link: "/personal-loan-hyderabad" },
    { id: 6, name: "Ahmedabad", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/ahmedabadICON.svg", link: "/personal-loan-ahmedabad" },
    { id: 7, name: "Bangalore", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/bangloreICON.svg", link: "/personal-loan-bangalore" },
    { id: 8, name: "Pune", loan: "Personal Loan", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/CityICONS/puneICON.svg", link: "/personal-loan-pune" }
];

const CitiesSection = () => {
    return (
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-8 lg:mt-12 relative">
            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-8 md:mb-10">
                    <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800 mb-3">
                        Personal Loans Available in Your City
                    </h2>
                    <p className="text-[14px] text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Find the best personal loan options in your city from Delhi and Mumbai to Bangalore and Pune.
                        Enjoy quick approval, minimal documentation, and fast disbursal from trusted lenders near you.
                    </p>
                </div>

                {/* Desktop View - Grid Layout */}
                <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                    {cities.map((city) => (
                        <a
                            key={city.id}
                            href={city.link}
                            className="group flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all duration-300 cursor-pointer bg-white"
                        >
                            <div className="flex items-center gap-4">
                                {/* Number Badge */}
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">
                                    {city.id}
                                </div>

                                {/* City Icon */}
                                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                                    <img alt={city.name} className="w-10 h-10 object-contain" src={city.image} />
                                </div>

                                {/* City Info */}
                                <div className="flex flex-col">
                                    <span className="text-[12px] text-gray-500 font-medium">Personal Loan</span>
                                    <h3 className="text-[16px] font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                                        {city.name}
                                    </h3>
                                </div>
                            </div>

                            {/* Arrow Icon */}
                            <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </a>
                    ))}
                </div>

                {/* Mobile View - Horizontal Scroll */}
                <div className="md:hidden overflow-x-auto overflow-y-hidden no-scrollbar mt-6 pb-4">
                    <div className="flex gap-4">
                        {cities.map((city) => (
                            <a
                                key={city.id}
                                href={city.link}
                                className="group flex-shrink-0 w-[280px] p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all duration-300 bg-white"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    {/* Number Badge */}
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">
                                        {city.id}
                                    </div>
                                    {/* Arrow */}
                                    <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>

                                <div className="flex items-center gap-3 mb-3">
                                    {/* City Icon */}
                                    <div className="flex-shrink-0 w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center">
                                        <img alt={city.name} className="w-9 h-9 object-contain" src={city.image} />
                                    </div>
                                    <div>
                                        <span className="text-[11px] text-gray-500">Personal Loan</span>
                                        <h3 className="text-[18px] font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                                            {city.name}
                                        </h3>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* View All Cities Link */}
                <div className="text-center mt-8">
                    <a
                        href="/all-cities"
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-all duration-200 hover:gap-3"
                    >
                        <span>View All Cities</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CitiesSection;