import React from 'react';

const HeroSection = () => {
    return (
        <section className="relative h-[350px] sm:h-[549px] w-full overflow-hidden">
            <div className="absolute inset-0">
                {/* Mobile Image - visible on mobile only */}
                <img
                    alt="Hero Background"
                    decoding="async"
                    className="w-full h-full object-cover block sm:hidden"
                    src="https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/AboutUsMobile.png"
                />
                {/* Desktop Image - visible on desktop only */}
                <img
                    alt="Hero Background"
                    decoding="async"
                    className="w-full h-full object-cover hidden sm:block"
                    src="https://d2gvxogasgbiss.cloudfront.net/com/images/AboutUs/AboutUsBanner.jpg"
                />
                <div className="hidden md:block absolute inset-0 bg-primary/20"></div>
            </div>
        </section>
    );
};

export default HeroSection;