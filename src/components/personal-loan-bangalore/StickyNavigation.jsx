import React from 'react';

const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'highlight', label: 'Highlights' },
    { id: 'features', label: 'Features & Benefits' },
    { id: 'typesOfLoans', label: 'Types of Loans' },
    { id: 'emiCalculator', label: 'EMI Calculator' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'requiredDocuments', label: 'Required Documents' },
    { id: 'tipstoImprove', label: 'Tips to Improve' },
    { id: 'howToApply', label: 'How to Apply' },
    { id: 'faq', label: 'FAQ' }
];

const StickyNavigation = () => {
    return (
        <div className="sticky z-50 bg-white border-t border-b border-gray-200 shadow-sm" style={{ top: '62.5px' }}>
            <div className="flex overflow-x-auto overflow-y-hidden gap-4 py-3 lg:py-4 no-scrollbar justify-start md:justify-center px-4 sm:px-6 md:px-8">
                {sections.map((section) => (
                    <div key={section.id} className="shrink-0 rounded-full text-center text-[14px] font-medium px-3">
                        <a href={`#${section.id}`} className="group inline-block relative cursor-pointer font-medium transition-colors text-gray-700 hover:text-blue-600">
                            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1.5">{section.label}</span>
                            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-600 origin-bottom transition-transform duration-300 scale-x-0 group-hover:scale-x-100"></span>
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StickyNavigation;