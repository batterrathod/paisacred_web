import React from 'react';

const JoinTeamSection = () => {
    return (
        <section className="relative h-[400px] w-full overflow-hidden my-10">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0">
                    <img 
                        alt="Join Our Team Background" 
                        loading="lazy" 
                        className="object-cover object-center w-full h-full" 
                        src="https://d2gvxogasgbiss.cloudfront.net/com/images/ContactUs/join-team-bg.jpg" 
                    />
                </div>
                <div className="absolute inset-0 bg-black/30"></div>
            </div>
            <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4 sm:gap-6 px-4">
                <div className="flex flex-col gap-3 sm:gap-4 lg:gap-0 items-center text-center max-w-[331px] sm:max-w-[612px] lg:max-w-[612px]">
                    <h2 className="text-[22px] sm:text-[32px] font-bold leading-[36px] sm:leading-[48px] lg:leading-[60px] text-white">
                        Join Our Team
                    </h2>
                    <div className="text-[18px] leading-[100%] text-white mt-5 lg:mt-[16px] font-medium lg:font-normal">
                        <p className="mb-0">For Queries related to Careers, send your</p>
                        <p>CVs with a cover letter at</p>
                    </div>
                </div>
                <div className="bg-white rounded-full px-6 sm:px-12 lg:px-12 py-3 sm:py-[18px] lg:py-[18px] flex items-center justify-center mt-4 lg:mt-7">
                    <a href="mailto:careers@PaisaCred.in" className="text-[16px] text-primary cursor-pointer font-semibold">
                        careers@PaisaCred.in
                    </a>
                </div>
            </div>
        </section>
    );
};

export default JoinTeamSection;