import React from 'react';

const AboutIntro = () => {
    return (
        <section className="px-4 sm:px-6 md:px-8 lg:px-20 xl:px-[80px] py-6 sm:py-12 lg:py-0 mt-10">
            <div className="max-w-300 mx-auto text-center">
                <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800 mb-4 sm:mb-6">
                    About PaisaCred
                </h2>
                <p className="text-[14px] text-gray-600 mx-auto leading-relaxed text-left lg:text-center">
                    PaisaCred.com is India's 1st Loan Consolidation Marketplace and a one-stop loan comparison platform for personal and business loans. Serving salaried individuals, self-employed professionals, and business owners across India. Owned by AF Financial Technology Pvt. Ltd.
                </p>
            </div>
        </section>
    );
};

export default AboutIntro;