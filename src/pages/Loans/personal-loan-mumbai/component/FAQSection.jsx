import React, { useState, useEffect } from 'react';

const FAQSection = () => {
    const [faqs, setFaqs] = useState([]);
    const [activeFaq, setActiveFaq] = useState(null);
    const [showAllFaqs, setShowAllFaqs] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch FAQs from MySQL database
    useEffect(() => {
        const fetchFaqs = async () => {
            try {
                const response = await fetch('http://localhost/web/get_faqs.php?category=personal-loan');
                const data = await response.json();

                if (data.success) {
                    setFaqs(data.faqs);
                } else {
                    setError(data.message || 'Failed to load FAQs');
                    // Fallback data
                    setFaqs([
                        { id: 1, question: "Why should I apply for a personal loan through PaisaCredinstead of directly with a bank?", answer: "Applying through PaisaCredsaves you time and effort. Instead of visiting multiple banks or filling out separate applications, you can compare personal loan offers from 20+ RBI-regulated banks and NBFCs in one place. You also get free guidance from loan experts, minimal documentation, and support at every step, from choosing the right offer to document verification. This increases your chances of approval and helps you find a loan that actually fits your needs, not just what one bank offers." },
                        { id: 2, question: "Do I need collateral or a guarantor for a personal loan?", answer: "No. You don't need to provide any collateral like gold, property, or other assets. You also don't need a guarantor to apply for a personal loan through PaisaCred. Personal loans are unsecured, and approval is mainly based on your income, credit score, and repayment capacity." },
                        { id: 3, question: "How fast can I get a personal loan through PaisaCred?", answer: "If your documents are in order and your profile meets the eligibility criteria, loan approval can happen quickly, often within 24 hours. Once approved, the loan amount is credited to your bank account without delay. The online process, quick call support, and guided verification help speed things up significantly." },
                        { id: 4, question: "Are there any hidden charges when applying through PaisaCred?", answer: "No. PaisaCredclearly mentions that there are no hidden charges. You are informed upfront about interest rates, processing fees (usually 1%–3% plus taxes), and stamp duty (as per state rules). You can review all charges before finalising the loan, so you know exactly what you're signing up for." }
                    ]);
                }
            } catch (err) {
                console.error('Error fetching FAQs:', err);
                setError('Network error. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchFaqs();
    }, []);

    const visibleFaqs = showAllFaqs ? faqs : faqs.slice(0, 2);

    if (loading) {
        return (
            <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10 pb-12 lg:pb-20" id="faq">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="flex justify-center items-center py-12">
                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10 pb-12 lg:pb-20" id="faq">
            <div className="mx-auto max-w-3xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800">FAQs</h2>
                    <p className="mt-3 text-gray-600 text-[16px]">All frequently asked questions related to Personal Loans</p>
                </div>

                {/* FAQ List */}
                <div className="flex flex-col gap-4">
                    {visibleFaqs.map((faq, index) => (
                        <div key={faq.id || index} className="rounded-lg border border-blue-100 bg-blue-50/30 overflow-hidden">
                            <button
                                type="button"
                                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                                className="w-full flex items-center justify-between text-left px-5 sm:px-6 py-4 sm:py-5 hover:bg-blue-50 transition-colors duration-200"
                            >
                                <span className="text-[16px] w-[85%] font-medium text-gray-800">{faq.question}</span>
                                <span className="flex h-8 w-8 items-center bg-blue-600 justify-center rounded-full text-white transition-transform text-[20px] font-bold">
                                    {activeFaq === index ? '−' : '+'}
                                </span>
                            </button>
                            {activeFaq === index && (
                                <div className="px-5 sm:px-6 pb-4 sm:pb-5 border-t border-blue-100">
                                    <p className="text-[14px] text-gray-600 leading-relaxed whitespace-pre-line">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Show More / Show Less Button */}
                {faqs.length > 2 && (
                    <div className="flex justify-center mt-6">
                        <button
                            type="button"
                            onClick={() => setShowAllFaqs(!showAllFaqs)}
                            className="px-6 py-3 text-sm font-semibold text-blue-600 border-2 border-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-200"
                        >
                            {showAllFaqs ? 'Show Less' : 'Show More'}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default FAQSection;