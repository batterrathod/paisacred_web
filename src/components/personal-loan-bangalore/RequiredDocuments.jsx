import React from 'react';

const documentCategories = [
    { title: "Identity Proof", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/identyProofIcon.svg", subtitle: "Any 1 of the following", documents: ["Passport", "Voter ID", "Driving License", "Aadhaar Card (Mandatory)", "PAN Card (Mandatory)"] },
    { title: "Address Proof", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/AddressProofIcon.svg", subtitle: "Any 1 of the following", documents: ["Passport", "Utility Bill", "Aadhaar Card", "Driving License"] },
    { title: "Other Docs", icon: "https://d2gvxogasgbiss.cloudfront.net/com/images/otherDocuments.svg", subtitle: "Mandatory", documents: ["Salary Slips (Last 3 months)", "Salary A/C Bank Statement (Last 3 months)"] }
];

const RequiredDocuments = () => {
    return (
        <section className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-5 lg:mt-10" id="requiredDocuments">
            <div className="mx-auto max-w-300">
                <h2 className="text-center text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray5 mb-6 md:mb-8"><span className="text-primary">Required Documents for</span> Personal Loan</h2>
                <div className="rounded-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
                        {documentCategories.map((category, idx) => (
                            <div key={idx} className="border border-lightGray7 rounded-xl">
                                <div className="flex items-center gap-3 border-b border-lightGray7 p-4">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-blue6/10 flex items-center justify-center rounded-md"><img alt={category.title} width="32" height="32" src={category.icon} /></div>
                                    <h3 className="text-[16px] font-semibold text-gray5">{category.title}</h3>
                                </div>
                                <div className="p-6">
                                    <p className="text-[14px] font-medium text-black mb-4">{category.subtitle}</p>
                                    <ul className="space-y-5">
                                        {category.documents.map((doc, i) => (
                                            <li key={i} className="flex items-center gap-3"><img alt="Check" width="20" height="20" src="https://d2gvxogasgbiss.cloudfront.net/com/images/blueTickWithCircle.svg" /><span className="text-[14px] text-gray5">{doc}</span></li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RequiredDocuments;