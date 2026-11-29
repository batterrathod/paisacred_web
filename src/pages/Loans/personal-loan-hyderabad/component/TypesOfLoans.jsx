import React, { useState } from 'react';

const loanTypes = [
    { id: 1, title: "Personal Loan for Salaried Employees", description: "Just state your salary in the past 3 months, and the money will be credited to your bank account in 24 hours.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/salariedEmp.jpg" },
    { id: 2, title: "Personal Loan for Women", description: "We believe in empowering women. That's why women in Noida can borrow loans at the lowest rate of interest with PaisaCred.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/woman2.jpg" },
    { id: 3, title: "Personal Loan for Government Employees", description: "Government employees are the most preferred candidates on the loan application priority list. Apply now and get approval within 24 hours.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/govEmp2.jpg" },
    { id: 4, title: "Personal Loan for Education", description: "Don't let your low income affect your child's education. Apply for a personal loan for educational purposes to get instant funds within 24 hours.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/debt.jpg" },
    { id: 5, title: "Personal Loan for Doctors", description: "PaisaCredhelps doctors in times of need with personal loans at guaranteed lowest interest rates starting at 9.99%.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/doctor2.jpg" },
    { id: 6, title: "Personal Loan for Travel", description: "Why wait for that monthly pay cheque to take a trip to your dream destination? Just apply for a personal loan to travel with us.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/travel2.jpg" },
    { id: 7, title: "Personal Loan for Wedding", description: "Don't wait for years to have an amazing wedding. Apply for the loan now, and plan your wedding without worrying about expenses.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/wedding.jpg" },
    { id: 8, title: "Personal Loan for Home Renovation", description: "Don't think twice to renovate, repair, or expand your home this festive season. Apply for a loan to make your home brand new.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/home.jpg" },
    { id: 9, title: "Personal Loan for Personal", description: "Why are you paying multiple EMIs for multiple loans? Apply for a personal loan for Personal and pay just 1 EMI/month.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/debt.jpg" },
    { id: 10, title: "Personal Loan for Overdraft Needs", description: "Apply for an overdraft EMI-free loan even if you have 0 balance in your bank account. Pay just interest on the used loan amount.", image: "https://d2gvxogasgbiss.cloudfront.net/com/images/LoanTypes/overdraftNeeds.jpg" }
];

const TypesOfLoans = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? loanTypes.length - 1 : prev - 1));
    const handleNext = () => setActiveIndex((prev) => (prev + 1) % loanTypes.length);

    return (
        <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10" id="typesOfLoans">
            <div className="mx-auto max-w-300">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6 md:mb-8">
                    <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray5 text-center md:text-left">Types of Personal Loans</h2>
                    <div className="hidden md:flex items-center justify-end gap-3">
                        <button type="button" onClick={handlePrev} className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border transition touch-manipulation border-primary hover:-translate-y-[2px] hover:bg-opacity-10 active:bg-primary active:bg-opacity-20">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 6L8 12L14 18" stroke="#053cc9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                        </button>
                        <button type="button" onClick={handleNext} className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border transition touch-manipulation border-primary hover:-translate-y-[2px] hover:bg-opacity-10 active:bg-primary active:bg-opacity-20">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 6L16 12L10 18" stroke="#053cc9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                        </button>
                    </div>
                </div>

                {/* Mobile View */}
                <div className="md:hidden overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 pl-4 pr-4" style={{ scrollBehavior: 'smooth' }}>
                    <div className="flex gap-4">
                        {loanTypes.map((loan) => (
                            <div key={loan.id} className="w-[85vw] min-w-[85vw] max-w-[85vw] shrink-0 bg-white rounded-2xl border border-lightGray3 overflow-hidden snap-center p-4 flex flex-col justify-between">
                                <div className="flex flex-col gap-2"><div className="relative w-full h-48 overflow-hidden rounded-xl"><img alt={loan.title} className="object-cover w-full h-full" src={loan.image} /></div><div className="pt-4"><h3 className="text-[16px] font-semibold text-gray5 mb-2">{loan.title}</h3><p className="text-[14px] text-gray8 leading-relaxed mb-4">{loan.description}</p></div></div>
                                <a href="/apply-now" className="inline-flex items-center text-primary text-[18px] font-semibold hover:text-blue2 transition-colors duration-200 group">Apply Now <span className="ml-2 inline-block transition-transform group-hover:translate-x-1 text-[18px] font-thin">&gt;</span></a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Desktop View */}
                <div className="mt-8 overflow-hidden hidden md:block" aria-live="polite">
                    <div className="flex transition-transform duration-500 ease-in-out" style={{ gap: '20px', transform: `translateX(calc(-${activeIndex * (33.333 + 13.333)}% - ${activeIndex * 13.333}px))` }}>
                        {loanTypes.map((loan) => (
                            <div key={loan.id} className="rounded-2xl border border-lightGray3 p-5 hover:shadow-[0_0_16px_0_#053cc933] hover:border-primary/60 transition-shadow duration-300 flex flex-col gap-4 justify-between" style={{ flex: '0 0 calc(33.3333% - 13.3333px)' }}>
                                <div className="flex flex-col gap-2"><div className="relative w-full h-48 md:h-40 overflow-hidden rounded-xl mb-4"><img alt={loan.title} className="object-cover w-full h-full" src={loan.image} /></div><h3 className="text-[16px] lg:text-[18px] font-semibold text-gray5">{loan.title}</h3><p className="mt-2 text-[14px] text-gray8">{loan.description}</p></div>
                                <a href="/apply-now" className="flex items-center text-primary text-[14px] font-semibold hover:text-blue2 transition-colors duration-200 group">Apply Now <span className="ml-2 inline-block transition-transform group-hover:translate-x-1 text-[24px] font-thin">&gt;</span></a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TypesOfLoans;