import React from 'react';

const cities = [
    "Delhi", "Ludhiana", "Nagpur", "Vadodara", "Mumbai", "Faridabad", "Indore", "Agra",
    "Bengaluru", "Vasai-Virar", "Nashik", "Rajkot", "Kolkata", "Dhanbad", "Jabalpur",
    "Srinagar", "Hyderabad", "Gurugram", "Noida", "Ranchi", "Chandigarh", "Bhopal",
    "Meerut", "Varanasi", "Amritsar", "Howrah", "Gwalior", "Coimbatore", "Madurai",
    "Jaipur", "Guwahati", "Chennai", "Visakhapatnam", "Surat", "Pune", "Jodhpur",
    "Thane", "Kanpur", "Patna", "Vijayawada"
];

// Split cities into two columns for mobile
const midPoint = Math.ceil(cities.length / 2);
const leftCities = cities.slice(0, midPoint);
const rightCities = cities.slice(midPoint);

const ServiceCities = () => {
    return (
        <section className="relative overflow-hidden bg-white mb-10 lg:mb-5">
            <div className="relative">
                <div className="max-w-300 mx-auto lg:rounded-[20px] bg-primary relative overflow-hidden">
                    {/* Desktop Background */}
                    <div className="hidden lg:block absolute bottom-0 w-full h-[280px]">
                        <div className="relative w-full h-full">
                            <img 
                                alt="City Landscape Background" 
                                decoding="async" 
                                className="object-cover object-bottom w-full h-full brightness-0 invert" 
                                src="https://d2gvxogasgbiss.cloudfront.net/com/images/ContactUs/cityBGlandscape.svg" 
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 px-4 sm:px-6 md:px-10 py-8 md:py-10">
                        <div className="grid grid-cols-1 lg:grid-cols-[450px_minmax(850px,1fr)_100px] gap-6 items-start lg:items-center min-h-[588px]">
                            {/* Left Text */}
                            <div className="mb-4 sm:mb-6 lg:mb-0 lg:max-w-[427px] text-center lg:text-left">
                                <h2 className="text-[22px] sm:text-[28px] md:text-[32px] font-semibold text-white mb-3 sm:mb-4 lg:mb-6 leading-tight">
                                    We're Closer Than You Think!
                                </h2>
                                <p className="text-[16px] text-white/80 leading-relaxed">
                                    Now serving customers across 100+ cities in India wherever you are, PaisaCred is just a click away.
                                </p>
                            </div>

                            {/* Cities Grid - Mobile */}
                            <div className="w-full lg:px-0">
                                <div className="flex lg:hidden justify-between items-start gap-x-4 w-full">
                                    <div className="flex flex-col gap-y-3 shrink-0">
                                        {leftCities.map((city, index) => (
                                            <div key={index} className="text-[16px] font-medium text-white whitespace-nowrap">
                                                <span className="text-white mr-3">•</span>{city}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex flex-col gap-y-3 shrink-0">
                                        {rightCities.map((city, index) => (
                                            <div key={index} className="text-[16px] font-medium text-white whitespace-nowrap">
                                                <span className="text-white mr-3">•</span>{city}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Cities Grid - Desktop */}
                                <div className="hidden lg:grid lg:grid-cols-4 w-fit gap-x-2 gap-y-8">
                                    {cities.map((city, index) => (
                                        <div key={index} className="text-[16px] font-medium text-white whitespace-nowrap">
                                            <span className="text-white mr-2">•</span>{city}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Background */}
                <div className="lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[341px] z-0">
                    <div className="relative w-full h-full">
                        <img 
                            alt="City Landscape Background" 
                            loading="lazy" 
                            className="object-contain object-bottom w-full h-full" 
                            src="https://d2gvxogasgbiss.cloudfront.net/com/images/ContactUs/cityBGlandscape.svg" 
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceCities;