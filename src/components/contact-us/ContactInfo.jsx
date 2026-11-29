import React from 'react';

const ContactInfo = () => {
    return (
        <div className="order-2 lg:order-1 flex flex-col lg:max-w-[612px]">
            {/* Desktop Header */}
            <div className="hidden lg:flex flex-col gap-[19px] mb-[48px]">
                <h1 className="text-[18px] sm:text-[20px] md:text-[28px] font-semibold leading-[100%] text-gray-800">
                    Lets Get in <span className="text-primary">Touch!</span>
                </h1>
                <p className="text-[16px] leading-[100%] text-gray-600">
                    Have a question or need assistance? Reach out to us via Email or Phone. We're eager to assist you.
                </p>
            </div>

            {/* Desktop Contact Info */}
            <div className="hidden lg:flex flex-col gap-[40px]">
                {/* Phone */}
                <div className="flex items-center gap-[24px]">
                    <div className="w-12 h-12 rounded-[7.529px] bg-blue-50 flex items-center justify-center shrink-0">
                        <img alt="Phone" loading="lazy" width="28" height="28" className="w-7 h-7" src="https://d2gvxogasgbiss.cloudfront.net/com/images/phoneIcon.svg" />
                    </div>
                    <div className="flex flex-col gap-[4px]">
                        <p className="text-[14px] text-gray-500">Phone:</p>
                        <p className="text-[16px] text-gray-700">987-388-3888</p>
                    </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-[24px]">
                    <div className="w-12 h-12 rounded-[9.725px] bg-blue-50 flex items-center justify-center shrink-0">
                        <img alt="Email" loading="lazy" width="28" height="28" className="w-7 h-7" src="https://d2gvxogasgbiss.cloudfront.net/com/images/mailIcon.svg" />
                    </div>
                    <div className="flex flex-col gap-[4px]">
                        <p className="text-[14px] text-gray-500">Email:</p>
                        <p className="text-[16px] text-gray-700">support@PaisaCred.in</p>
                    </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-[24px]">
                    <div className="w-12 h-12 rounded-[7.529px] bg-blue-50 flex items-center justify-center shrink-0">
                        <img alt="Address" loading="lazy" width="28" height="28" className="w-7 h-7" src="https://d2gvxogasgbiss.cloudfront.net/com/images/blueBuildingIcon.svg" />
                    </div>
                    <div className="flex flex-col gap-[4px]">
                        <p className="text-[14px] text-gray-500">Address:</p>
                        <div className="text-[16px] text-gray-700 leading-[normal]">
                            <p className="mb-0">
                                <span className="text-primary">Registered Address:</span>
                                <span> 5/2/8, Geeta Colony, Delhi 110031 </span>
                            </p>
                            <p className="mb-0">
                                <span className="text-primary">Corporate Address:</span>
                                <span> A12 and 13, First Floor, Office No 4, </span>
                            </p>
                            <p>Sector 16, Noida, Uttar Pradesh - 201301</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Contact Info */}
            <div className="mt-8 lg:hidden flex flex-col gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-[7.529px] bg-blue-50 flex items-center justify-center shrink-0">
                        <img alt="Phone" loading="lazy" width="28" height="28" className="w-7 h-7" src="https://d2gvxogasgbiss.cloudfront.net/com/images/phoneIcon.svg" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-[14px] text-gray-500">Phone:</p>
                        <p className="text-[16px] text-gray-700">987-388-3888</p>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-[9.725px] bg-blue-50 flex items-center justify-center shrink-0">
                        <img alt="Email" loading="lazy" width="28" height="28" className="w-7 h-7" src="https://d2gvxogasgbiss.cloudfront.net/com/images/mailIcon.svg" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-[14px] text-gray-500">Email:</p>
                        <p className="text-[16px] text-gray-700">support@PaisaCred.in</p>
                    </div>
                </div>
                <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-[7.529px] bg-blue-50 flex items-center justify-center shrink-0">
                        <img alt="Address" loading="lazy" width="28" height="28" className="w-7 h-7" src="https://d2gvxogasgbiss.cloudfront.net/com/images/blueBuildingIcon.svg" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-[14px] text-gray-500">Address:</p>
                        <div className="text-[16px] text-gray-700 leading-[normal]">
                            <p className="mb-0">
                                <span className="text-primary">Registered Address:</span>
                                <span> 5/2/8, Geeta Colony, Delhi 110031 </span>
                            </p>
                            <p className="mb-0">
                                <span className="text-primary">Corporate Address:</span>
                                <span> A12 and 13, First Floor, Office No 4, </span>
                            </p>
                            <p>Sector 16, Noida, Uttar Pradesh - 201301</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;