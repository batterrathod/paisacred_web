import React, { useState, useEffect } from 'react';

// UTM utility
const getUtmParams = () => {
    const params = new URLSearchParams(window.location.search);
    return {
        utm_source:   params.get('utm_source')   || '',
        utm_medium:   params.get('utm_medium')   || '',
        utm_campaign: params.get('utm_campaign') || '',
        utm_term:     params.get('utm_term')     || '',
        utm_content:  params.get('utm_content')  || '',
        gclid:        params.get('gclid')        || ''
    };
};

const storeUtms = () => {
    const utms = getUtmParams();
    // Only overwrite if real UTM found
    if (utms.utm_source) {
        sessionStorage.setItem('utmData', JSON.stringify(utms));
    } else if (!sessionStorage.getItem('utmData')) {
        sessionStorage.setItem('utmData', JSON.stringify(utms));
    }
};

const getStoredUtms = () => {
    try {
        return JSON.parse(sessionStorage.getItem('utmData')) || {};
    } catch {
        return {};
    }
};

const ApplicationForm = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [leadId, setLeadId] = useState(null);
    const [offers, setOffers] = useState([]);
    const [loadingOffers, setLoadingOffers] = useState(false);
    const [loanAmountWords, setLoanAmountWords] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [cityLoading, setCityLoading] = useState(false);
    const [consentChecked, setConsentChecked] = useState(false);
    const [panLoading, setPanLoading] = useState(false);
    const [panError, setPanError] = useState('');
    const [panSuccess, setPanSuccess] = useState(false);
    const [isPanLocked, setIsPanLocked] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    const [formData, setFormData] = useState({
        pan: '',
        firstName: '',
        lastName: '',
        dob: '',
        email: '',
        mobileNumber: '',
        pincode: '',
        monthlyIncome: '',
        loanAmount: '',
        employmentStatus: '1',
        employerName: '',
        officePincode: '',
        businessRegistrationType: '',
        businessCurrentTurnover: '',
        businessYears: '',
        businessAccount: '',
        residenceType: '',
        creditScoreClass: ''
    });

    // Capture UTM on mount
    useEffect(() => {
        storeUtms();
    }, []);

    // Validation functions
    const validatePAN = (pan) => {
        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        if (!pan) return 'PAN number is required';
        if (!panRegex.test(pan.toUpperCase())) return 'Invalid PAN format (e.g., ABCDE1234F)';
        return '';
    };

    const validateName = (name, fieldName) => {
        if (!name) return `${fieldName} is required`;
        if (name.length < 2) return `${fieldName} must be at least 2 characters`;
        if (name.length > 50) return `${fieldName} must be less than 50 characters`;
        if (!/^[a-zA-Z\s'-]+$/.test(name)) return `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`;
        return '';
    };

    const validateEmail = (email) => {
        if (!email) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return 'Enter a valid email address (e.g., name@example.com)';
        return '';
    };

    const validateMobile = (mobile) => {
        if (!mobile) return 'Mobile number is required';
        if (!/^\d{10}$/.test(mobile)) return 'Enter a valid 10-digit mobile number';
        return '';
    };

    const validatePincode = (pincode) => {
        if (!pincode) return 'Pincode is required';
        if (!/^\d{6}$/.test(pincode)) return 'Enter a valid 6-digit pincode';
        return '';
    };

    const validateDOB = (dob) => {
        if (!dob) return 'Date of birth is required';
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
        if (age < 18) return 'You must be at least 18 years old';
        if (age > 100) return 'Please enter a valid date of birth';
        return '';
    };

    const validateMonthlyIncome = (income) => {
        if (!income) return 'Monthly income is required';
        const numIncome = parseInt(income);
        if (isNaN(numIncome)) return 'Enter a valid number';
        if (numIncome < 15000) return 'Minimum monthly income required is ₹15,000';
        if (numIncome > 10000000) return 'Monthly income seems too high. Please verify.';
        return '';
    };

    const validateLoanAmount = (amount) => {
        if (!amount) return 'Loan amount is required';
        const numAmount = parseInt(amount);
        if (isNaN(numAmount)) return 'Enter a valid number';
        if (numAmount < 50000) return 'Minimum loan amount is ₹50,000';
        if (numAmount > 5000000) return 'Maximum loan amount is ₹50,00,000';
        return '';
    };

    const validateEmployerName = (name) => {
        if (!name) return 'Employer name is required';
        if (name.length < 2) return 'Employer name must be at least 2 characters';
        return '';
    };

    const validateBusinessRegistration = (type) => {
        if (!type) return 'Business registration type is required';
        return '';
    };

    const numberToWords = (num) => {
        if (!num) return '';
        const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
        const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
        const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
        const convertToWords = (n) => {
            if (n === 0) return '';
            if (n < 10) return ones[n];
            if (n < 20) return teens[n - 10];
            if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
            if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convertToWords(n % 100) : '');
            if (n < 100000) return convertToWords(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + convertToWords(n % 1000) : '');
            if (n < 10000000) return convertToWords(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + convertToWords(n % 100000) : '');
            return convertToWords(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + convertToWords(n % 10000000) : '');
        };
        const amount = parseInt(String(num));
        if (isNaN(amount)) return '';
        return convertToWords(amount) + ' Rupees';
    };

    const convertDateFormat = (dateStr) => {
        if (!dateStr) return '';
        if (dateStr.includes('/')) {
            const parts = dateStr.split('/');
            if (parts.length === 3) {
                return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
            }
        }
        return dateStr;
    };

    const fetchPanDetails = async (panNumber) => {
        if (!panNumber || panNumber.length < 10) { setPanError(''); setPanSuccess(false); return; }
        const panValidation = validatePAN(panNumber);
        if (panValidation) { setPanError(panValidation); setPanSuccess(false); return; }
        setPanLoading(true);
        setPanError('');
        try {
            const response = await fetch(`http://localhost/web/pan.php?pan=${panNumber.toUpperCase()}`);
            const data = await response.json();
            if (data.success && data.data) {
                const panData = data.data;
                let firstName = '', lastName = '', dob = '';
                if (panData.panDetails) {
                    const details = panData.panDetails;
                    firstName = details.firstName || '';
                    lastName = details.lastName || '';
                    if (!firstName && details.fullName) {
                        const nameParts = details.fullName.trim().split(' ');
                        if (nameParts.length >= 1) firstName = nameParts[0];
                        if (nameParts.length >= 2) lastName = nameParts.slice(1).join(' ');
                    }
                    dob = details.dob || panData.dob || '';
                }
                if (!firstName) firstName = panData.firstName || '';
                if (!lastName) lastName = panData.lastName || '';
                if (!dob) dob = panData.dob || '';
                const formattedDob = convertDateFormat(dob);
                if (firstName && formattedDob) {
                    setFormData(prev => ({ ...prev, firstName, lastName, dob: formattedDob, pan: panNumber.toUpperCase() }));
                    setPanSuccess(true);
                    setIsPanLocked(true);
                    setPanError('');
                    setValidationErrors(prev => ({ ...prev, pan: '', firstName: '', lastName: '', dob: '' }));
                } else if (firstName) {
                    setFormData(prev => ({ ...prev, firstName, lastName, pan: panNumber.toUpperCase() }));
                    setPanSuccess(true);
                    setIsPanLocked(true);
                    setPanError('DOB not found. Please enter manually.');
                } else {
                    setPanError('Name not found. Please enter details manually.');
                    setPanSuccess(false);
                }
            } else {
                setPanError(data.error || 'PAN verification failed. Please enter details manually.');
                setPanSuccess(false);
            }
        } catch (error) {
            console.error('Error fetching PAN details:', error);
            setPanError('Network error. Please enter details manually.');
            setPanSuccess(false);
        } finally {
            setPanLoading(false);
        }
    };

    const handlePanChange = (e) => {
        if (isPanLocked) return;
        const panValue = e.target.value.toUpperCase();
        setFormData(prev => ({ ...prev, pan: panValue }));
        if (panValue.length < 10) { setPanError(''); setPanSuccess(false); }
        if (panValue.length === 10) fetchPanDetails(panValue);
    };

    const fetchPincodeDetails = async (pincode) => {
        if (pincode.length === 6) {
            setCityLoading(true);
            try {
                const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
                const data = await response.json();
                if (data[0]?.Status === 'Success') {
                    const postOffice = data[0].PostOffice[0];
                    setCity(postOffice.District);
                    setState(postOffice.State);
                } else { setCity(''); setState(''); }
            } catch (error) {
                console.error('Error fetching pincode details:', error);
            } finally {
                setCityLoading(false);
            }
        } else { setCity(''); setState(''); }
    };

    const validateField = (name, value) => {
        let error = '';
        switch (name) {
            case 'pan': error = validatePAN(value); break;
            case 'firstName': error = validateName(value, 'First name'); break;
            case 'lastName': error = validateName(value, 'Last name'); break;
            case 'email': error = validateEmail(value); break;
            case 'mobileNumber': error = validateMobile(value); break;
            case 'pincode': error = validatePincode(value); break;
            case 'dob': error = validateDOB(value); break;
            case 'monthlyIncome': error = validateMonthlyIncome(value); break;
            case 'loanAmount': error = validateLoanAmount(value); break;
            case 'employerName': if (formData.employmentStatus === '1') error = validateEmployerName(value); break;
            case 'businessRegistrationType': if (formData.employmentStatus === '2') error = validateBusinessRegistration(value); break;
            default: break;
        }
        setValidationErrors(prev => ({ ...prev, [name]: error }));
        return error;
    };

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        const checked = e.target.checked;
        let newValue = value;
        if (type === 'checkbox') newValue = checked ? '1' : '2';
        setFormData(prev => ({ ...prev, [name]: newValue }));
        if (name === 'loanAmount') setLoanAmountWords(numberToWords(value));
        if (name === 'pincode') fetchPincodeDetails(value);
        if (validationErrors[name]) setValidationErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        validateField(name, value);
    };

    const validateStep1 = () => {
        const errors = {
            pan: validatePAN(formData.pan),
            firstName: validateName(formData.firstName, 'First name'),
            lastName: validateName(formData.lastName, 'Last name'),
            dob: validateDOB(formData.dob),
            email: validateEmail(formData.email),
            mobileNumber: validateMobile(formData.mobileNumber),
            pincode: validatePincode(formData.pincode)
        };
        setValidationErrors(prev => ({ ...prev, ...errors }));
        return !Object.values(errors).some(e => e);
    };

    const validateStep2 = () => {
        const errors = {
            monthlyIncome: validateMonthlyIncome(formData.monthlyIncome),
            loanAmount: validateLoanAmount(formData.loanAmount)
        };
        setValidationErrors(prev => ({ ...prev, ...errors }));
        return !Object.values(errors).some(e => e);
    };

    const validateStep3 = () => {
        const errors = {};
        if (formData.employmentStatus === '1') {
            errors.employerName = validateEmployerName(formData.employerName);
            if (formData.officePincode) errors.officePincode = validatePincode(formData.officePincode);
        } else if (formData.employmentStatus === '2') {
            errors.businessRegistrationType = validateBusinessRegistration(formData.businessRegistrationType);
        }
        setValidationErrors(prev => ({ ...prev, ...errors }));
        const hasErrors = Object.values(errors).some(e => e);
        if (!hasErrors && !consentChecked) { alert('Please accept the terms and conditions'); return false; }
        return !hasErrors && consentChecked;
    };

    // Create Lead — UTM merged from sessionStorage
    const createLead = async () => {
    setLoading(true);
    const utms = getStoredUtms();

    const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        pan: formData.pan,
        dob: formData.dob,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
        pincode: formData.pincode,
        city: city, // Add this
        state: state, // Add this
        monthlyIncome: parseInt(formData.monthlyIncome),
        loanAmount: parseInt(formData.loanAmount), // This is already being sent
        employmentStatus: parseInt(formData.employmentStatus),
        consumerConsentDate: new Date().toISOString().slice(0, 19).replace('T', ' '),
        consumerConsentIp: '0.0.0.0',
        creditScoreClass: formData.creditScoreClass ? parseInt(formData.creditScoreClass) : null,
        // UTM — real source or default 'website'
        utm_source:   utms.utm_source   || 'website',
        utm_medium:   utms.utm_medium   || '',
        utm_campaign: utms.utm_campaign || '',
        utm_term:     utms.utm_term     || '',
        utm_content:  utms.utm_content  || '',
        gclid:        utms.gclid        || '',
        ...(formData.employmentStatus === '1' && {
            employerName: formData.employerName,
            officePincode: formData.officePincode
        }),
        ...(formData.employmentStatus === '2' && {
            businessRegistrationType: parseInt(formData.businessRegistrationType),
            residenceType: parseInt(formData.residenceType) || null,
            businessCurrentTurnover: parseInt(formData.businessCurrentTurnover) || null,
            businessYears: parseInt(formData.businessYears) || null,
            businessAccount: formData.businessAccount === '1' ? 1 : (formData.businessAccount === '2' ? 2 : null)
        })
    };

    try {
        const response = await fetch('http://localhost/web/create-lead.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (data.success) {
            setLeadId(data.leadId);
            await getOffers(data.leadId);
            setStep(4);
        } else {
            alert('Failed to create lead: ' + (data.message || 'Unknown error'));
        }
    } catch (error) {
        console.error('Error creating lead:', error);
        alert('Network error. Please try again.');
    } finally {
        setLoading(false);
    }
};
    const getOffers = async (leadId) => {
        setLoadingOffers(true);
        try {
            const response = await fetch(`http://localhost/web/get-offers.php?leadId=${leadId}`);
            const data = await response.json();
            if (data.success && data.offers) setOffers(data.offers);
        } catch (error) {
            console.error('Error fetching offers:', error);
        } finally {
            setLoadingOffers(false);
        }
    };

    const handleNext = () => {
        if (step === 1) {
            if (validateStep1()) setStep(2);
            else alert('Please fix the errors before continuing');
        } else if (step === 2) {
            if (validateStep2()) setStep(3);
            else alert('Please fix the errors before continuing');
        } else if (step === 3) {
            if (validateStep3()) createLead();
            else alert('Please fix the errors before continuing');
        }
    };

    const handleBack = () => setStep(step - 1);

    return (
        <div className="bg-white sm:px-6 md:px-8 lg:px-12 xl:px-16 relative">
            <img alt="Square Background" decoding="async" className="w-full h-full object-cover absolute top-0 left-0 z-0 pointer-events-none" src="https://d2gvxogasgbiss.cloudfront.net/com/images/squareBG.svg" />
            <div className="relative flex flex-wrap z-10 lg:flex-nowrap justify-center py-10 gap-5 mx-auto max-w-300 px-6 sm:px-0">
                {/* Left Content */}
                <div className="w-full lg:w-2/3 lg:order-1 flex flex-col justify-center gap-20">
                    <div>
                        <p className="text-center lg:text-left lg:mr-[10%] text-[22px] font-semibold sm:text-[40px] lg:text-[48px] lg:font-bold px-2 lg:px-0">
                            Get Personal Loan upto 50 lacs <span className="text-blue-600"> in Bangalore</span>
                        </p>
                    </div>
                    <div className="hidden lg:block">
                        <div className="mt-5 mx-auto">
                            <div className="grid grid-cols-4 gap-4 md:gap-6">
                                <div className="p-0 flex flex-col justify-center pl-0"><div className="mb-3 md:mb-4 flex items-center"><img alt="Customers Served icon" className="w-20 h-20" src="https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/HandShake.svg" /></div><h3 className="text-[18px] md:text-[24px] font-bold text-gray-700 mb-2">10 Lacs+</h3><p className="text-[12px] md:text-[14px] lg:text-[16px] text-gray-500 font-medium">Customers Served</p></div>
                                <div className="p-0 flex flex-col justify-center"><div className="mb-3 md:mb-4 flex items-center"><img alt="Google Reviews icon" className="w-20 h-20" src="https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/RatingStar.svg" /></div><h3 className="text-[18px] md:text-[24px] font-bold text-gray-700 mb-2">4.7/5</h3><p className="text-[12px] md:text-[14px] lg:text-[16px] text-gray-500 font-medium">Google Reviews</p></div>
                                <div className="p-0 flex flex-col justify-center"><div className="mb-3 md:mb-4 flex items-center"><img alt="Pincodes Serving icon" className="w-20 h-20" src="https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/Bank.svg" /></div><h3 className="text-[18px] md:text-[24px] font-bold text-gray-700 mb-2">10,000+</h3><p className="text-[12px] md:text-[14px] lg:text-[16px] text-gray-500 font-medium">Pincodes Serving</p></div>
                                <div className="p-0 flex flex-col justify-center"><div className="mb-3 md:mb-4 flex items-center"><img alt="Loans Disbursed icon" className="w-20 h-20" src="https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/Money.svg" /></div><h3 className="text-[18px] md:text-[24px] font-bold text-gray-700 mb-2">2000 Cr+</h3><p className="text-[12px] md:text-[14px] lg:text-[16px] text-gray-500 font-medium">Loans Disbursed</p></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="w-full bg-white lg:w-1/2 border border-blue-200 p-5 sm:p-10 rounded-2xl lg:rounded-4xl flex flex-col gap-5 lg:order-2 shadow-lg">
                    {/* Cashback Banner */}
                    <div className="flex w-full bg-[#F4FBF6] relative gap-3 md:gap-1 rounded-xl overflow-hidden">
                        <div className="flex items-center justify-center relative top-[-10px] overflow-visible">
                            <img 
                                alt="icon" 
                                loading="lazy" 
                                width="84" 
                                height="66" 
                                decoding="async" 
                                data-nimg="1" 
                                className="hidden lg:block object-contain" 
                                style={{color: 'transparent'}} 
                                sizes="84px" 
                                srcSet="/_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=16&amp;q=75 16w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=32&amp;q=75 32w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=48&amp;q=75 48w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=64&amp;q=75 64w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=96&amp;q=75 96w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=128&amp;q=75 128w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=256&amp;q=75 256w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=384&amp;q=75 384w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=640&amp;q=75 640w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=750&amp;q=75 750w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=828&amp;q=75 828w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=1080&amp;q=75 1080w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=1200&amp;q=75 1200w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=1920&amp;q=75 1920w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=2048&amp;q=75 2048w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=3840&amp;q=75 3840w" 
                                src="/_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-desktop.png&amp;w=3840&amp;q=75"
                            />
                            <img 
                                alt="icon" 
                                width="46" 
                                height="63" 
                                decoding="async" 
                                data-nimg="1" 
                                className="block lg:hidden object-contain" 
                                style={{color: 'transparent'}} 
                                sizes="46px" 
                                srcSet="/_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=16&amp;q=75 16w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=32&amp;q=75 32w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=48&amp;q=75 48w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=64&amp;q=75 64w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=96&amp;q=75 96w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=128&amp;q=75 128w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=256&amp;q=75 256w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=384&amp;q=75 384w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=640&amp;q=75 640w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=750&amp;q=75 750w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=828&amp;q=75 828w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=1080&amp;q=75 1080w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=1200&amp;q=75 1200w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=1920&amp;q=75 1920w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=2048&amp;q=75 2048w, /_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=3840&amp;q=75 3840w" 
                                src="/_next/image/?url=%2Fblog-assets%2Fimages%2Fen%2Flead-form-wallet-mobile.png&amp;w=3840&amp;q=75"
                            />
                        </div>
                        <div className="flex flex-col py-2 pr-3 self-center">
                            <span className="text-[11px] lg:text-sm font-medium text-neutral-900">
                                Get Cashback of 
                                <span className="font-semibold font-roboto text-[17px] lg:text-[20px]"> ₹</span> 
                                <span className="font-bold font-roboto text-[17px] lg:text-[20px]">1,000<sup>*</sup> </span>
                                on Loan Disbursal
                            </span>
                            <div className="flex justify-between text-xs text-text-tertiary lg:pt-1">
                                <span className="font-medium text-[8px] text-neutral-600">Valid till 31<sup>st</sup> May '26</span>
                                <span>
                                    <a href="https://www.paisabazaar.com/cashback-christmas-cheer-terms-and-conditions/" className="font-medium text-[8px] md:text-xxs text-neutral-600 border-b" target="_blank" rel="noopener noreferrer">
                                        *T&amp;C Apply
                                    </a>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Header Section with Title */}
                    <div className="flex flex-col items-center w-full text-center gap-2 pb-2">
                        <div className="flex items-center w-full lg:w-[90%]">
                            <div className="flex items-center flex-1">
                                <div className="h-px w-full bg-gradient-to-l from-[#373A3E] to-transparent"></div>
                                <div className="w-1 h-1 bg-[#373A3E] rotate-45"></div>
                            </div>
                            <span className="px-3 text-xs lg:text-sm font-medium text-neutral-700 whitespace-nowrap">Instant Personal Loan</span>
                            <div className="flex items-center flex-1">
                                <div className="w-1 h-1 bg-[#373A3E] rotate-45"></div>
                                <div className="h-px w-full bg-gradient-to-r from-[#373A3E] to-transparent"></div>
                            </div>
                        </div>
                        <p className="font-medium text-[18px] lg:text-lg">
                            Get up to <span className="text-primary font-bold">₹50 Lakhs</span> starting at
                            <span className="text-primary font-bold lead-form-underline"> Lowest Rates </span>
                        </p>
                    </div>

                    {/* Step Indicator */}
                    <div className="flex justify-between mb-2">
                        {[['1','Personal Info'],['2','Income & Loan'],['3','Employment'],['4','Offers']].map(([num, label]) => (
                            <div key={num} className={`flex-1 text-center ${step >= parseInt(num) ? 'text-blue-600' : 'text-gray-400'}`}>
                                <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center ${step >= parseInt(num) ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>{num}</div>
                                <span className="text-xs mt-1 block">{label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Step 1 */}
                    {step === 1 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">
                                    PAN Number <span className="text-red-500">*</span>
                                    <span className="text-xs text-gray-500 ml-2">(Auto-fetches Name & DOB)</span>
                                </label>
                                <div className="relative">
                                    <input
                                        name="pan"
                                        value={formData.pan}
                                        onChange={handlePanChange}
                                        onBlur={handleBlur}
                                        disabled={isPanLocked}
                                        className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] uppercase ${isPanLocked ? 'bg-gray-100 cursor-not-allowed' : panSuccess ? 'border-green-500 bg-green-50' : panError ? 'border-red-500' : validationErrors.pan ? 'border-red-500' : 'border-gray-300'}`}
                                        maxLength={10}
                                        placeholder="ABCDE1234F"
                                        required
                                    />
                                    {panLoading && <div className="absolute right-3 top-1/2 transform -translate-y-1/2"><div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>}
                                    {panSuccess && !panLoading && !isPanLocked && (
                                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    )}
                                    {isPanLocked && (
                                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                        </div>
                                    )}
                                </div>
                                {(panError || validationErrors.pan) && <span className="text-xs text-red-600 block mt-1">{panError || validationErrors.pan}</span>}
                                {panSuccess && !panError && <span className="text-xs text-green-600 block mt-1">✓ PAN verified!</span>}
                                <p className="text-xs text-gray-400 mt-1">Enter 10-digit PAN number to auto-fill your name and date of birth</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[13px] font-medium text-gray-700 mb-1">First Name <span className="text-red-500">*</span></label>
                                    <input name="firstName" value={formData.firstName} onChange={handleChange} onBlur={handleBlur} disabled={panSuccess && formData.firstName !== ''} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${(panSuccess && formData.firstName !== '') ? 'bg-gray-100 cursor-not-allowed' : ''} ${validationErrors.firstName ? 'border-red-500' : 'border-gray-300'}`} placeholder="Enter first name" required />
                                    {validationErrors.firstName && <span className="text-xs text-red-600 block mt-1">{validationErrors.firstName}</span>}
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-gray-700 mb-1">Last Name <span className="text-red-500">*</span></label>
                                    <input name="lastName" value={formData.lastName} onChange={handleChange} onBlur={handleBlur} disabled={panSuccess && formData.lastName !== ''} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${(panSuccess && formData.lastName !== '') ? 'bg-gray-100 cursor-not-allowed' : ''} ${validationErrors.lastName ? 'border-red-500' : 'border-gray-300'}`} placeholder="Enter last name" required />
                                    {validationErrors.lastName && <span className="text-xs text-red-600 block mt-1">{validationErrors.lastName}</span>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Date of Birth <span className="text-red-500">*</span></label>
                                <input type="date" name="dob" value={formData.dob} onChange={handleChange} onBlur={handleBlur} disabled={panSuccess && formData.dob !== ''} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${(panSuccess && formData.dob !== '') ? 'bg-gray-100 cursor-not-allowed' : ''} ${validationErrors.dob ? 'border-red-500' : 'border-gray-300'}`} required />
                                {validationErrors.dob && <span className="text-xs text-red-600 block mt-1">{validationErrors.dob}</span>}
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Email ID <span className="text-red-500">*</span></label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${validationErrors.email ? 'border-red-500' : 'border-gray-300'}`} placeholder="example@email.com" required />
                                {validationErrors.email && <span className="text-xs text-red-600 block mt-1">{validationErrors.email}</span>}
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Mobile Number <span className="text-red-500">*</span></label>
                                <input type="tel" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} onBlur={handleBlur} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${validationErrors.mobileNumber ? 'border-red-500' : 'border-gray-300'}`} maxLength={10} placeholder="9876543210" required />
                                {validationErrors.mobileNumber && <span className="text-xs text-red-600 block mt-1">{validationErrors.mobileNumber}</span>}
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Pincode <span className="text-red-500">*</span></label>
                                <input name="pincode" value={formData.pincode} onChange={handleChange} onBlur={handleBlur} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${validationErrors.pincode ? 'border-red-500' : 'border-gray-300'}`} maxLength={6} placeholder="Enter 6-digit pincode" />
                                {validationErrors.pincode && <span className="text-xs text-red-600 block mt-1">{validationErrors.pincode}</span>}
                                {cityLoading && <span className="text-xs text-gray-500">Fetching city...</span>}
                                {city && !validationErrors.pincode && <span className="text-xs text-green-600 block mt-1">📍 {city}, {state}</span>}
                            </div>
                        </div>
                    )}

                    {/* Step 2 */}
                    {step === 2 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Monthly Income (₹) <span className="text-red-500">*</span></label>
                                <input type="number" name="monthlyIncome" value={formData.monthlyIncome} onChange={handleChange} onBlur={handleBlur} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${validationErrors.monthlyIncome ? 'border-red-500' : 'border-gray-300'}`} placeholder="Enter your monthly income" required />
                                {validationErrors.monthlyIncome && <span className="text-xs text-red-600 block mt-1">{validationErrors.monthlyIncome}</span>}
                            </div>
                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Loan Amount (₹) <span className="text-red-500">*</span></label>
                                <input type="number" name="loanAmount" value={formData.loanAmount} onChange={handleChange} onBlur={handleBlur} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${validationErrors.loanAmount ? 'border-red-500' : 'border-gray-300'}`} placeholder="Enter desired loan amount" required />
                                {validationErrors.loanAmount && <span className="text-xs text-red-600 block mt-1">{validationErrors.loanAmount}</span>}
                                {loanAmountWords && !validationErrors.loanAmount && <span className="text-xs text-green-600 block mt-1">{loanAmountWords}</span>}
                            </div>
                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Credit Score Class (Optional)</label>
                                <select name="creditScoreClass" value={formData.creditScoreClass} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px]">
                                    <option value="">Select Credit Score</option>
                                    <option value="1">Prime (730+)</option>
                                    <option value="2">Near Prime (680-729)</option>
                                    <option value="3">Sub-Prime (below 680)</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Step 3 */}
                    {step === 3 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Employment Status <span className="text-red-500">*</span></label>
                                <select name="employmentStatus" value={formData.employmentStatus} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px]">
                                    <option value="1">Salaried</option>
                                    <option value="2">Self Employed</option>
                                </select>
                            </div>

                            {formData.employmentStatus === '1' ? (
                                <>
                                    <div>
                                        <label className="block text-[13px] font-medium text-gray-700 mb-1">Employer Name <span className="text-red-500">*</span></label>
                                        <input name="employerName" value={formData.employerName} onChange={handleChange} onBlur={handleBlur} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${validationErrors.employerName ? 'border-red-500' : 'border-gray-300'}`} placeholder="Company name" required />
                                        {validationErrors.employerName && <span className="text-xs text-red-600 block mt-1">{validationErrors.employerName}</span>}
                                    </div>
                                    <div>
                                        <label className="block text-[13px] font-medium text-gray-700 mb-1">Office Pincode <span className="text-red-500">*</span></label>
                                        <input name="officePincode" value={formData.officePincode} onChange={handleChange} onBlur={handleBlur} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px]" maxLength={6} placeholder="Office area pincode" />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <label className="block text-[13px] font-medium text-gray-700 mb-1">Business Registration Type <span className="text-red-500">*</span></label>
                                        <select name="businessRegistrationType" value={formData.businessRegistrationType} onChange={handleChange} onBlur={handleBlur} className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px] ${validationErrors.businessRegistrationType ? 'border-red-500' : 'border-gray-300'}`} required>
                                            <option value="">Select</option>
                                            <option value="1">GST</option>
                                            <option value="2">Shop & Establishment</option>
                                            <option value="3">Municipal Corporation</option>
                                            <option value="4">Palika Gramapanchayat</option>
                                            <option value="5">Udyog Aadhar</option>
                                            <option value="6">Drugs License</option>
                                            <option value="7">Other</option>
                                            <option value="8">No business proof</option>
                                        </select>
                                        {validationErrors.businessRegistrationType && <span className="text-xs text-red-600 block mt-1">{validationErrors.businessRegistrationType}</span>}
                                    </div>
                                    {formData.businessRegistrationType && formData.businessRegistrationType !== '8' && (
                                        <>
                                            <div>
                                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Residence Type</label>
                                                <select name="residenceType" value={formData.residenceType} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px]">
                                                    <option value="">Select</option>
                                                    <option value="1">Rented</option>
                                                    <option value="2">Owned</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Business Turnover</label>
                                                <select name="businessCurrentTurnover" value={formData.businessCurrentTurnover} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px]">
                                                    <option value="">Select</option>
                                                    <option value="1">Up to 6 lacs</option>
                                                    <option value="2">6-12 lacs</option>
                                                    <option value="3">12-20 lacs</option>
                                                    <option value="4">Above 20 lacs</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[13px] font-medium text-gray-700 mb-1">Years in Business</label>
                                                <select name="businessYears" value={formData.businessYears} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[14px]">
                                                    <option value="">Select</option>
                                                    <option value="1">Less than 1 year</option>
                                                    <option value="2">1-2 years</option>
                                                    <option value="3">More than 2 years</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input type="checkbox" name="businessAccount" checked={formData.businessAccount === '1'} onChange={handleChange} />
                                                    <span className="text-[13px] text-gray-700">Do you have a current account in the name of business?</span>
                                                </label>
                                            </div>
                                        </>
                                    )}
                                </>
                            )}

                            <div className="bg-gray-50 p-4 rounded-lg mt-4">
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input type="checkbox" checked={consentChecked} onChange={(e) => setConsentChecked(e.target.checked)} className="w-5 h-5 mt-0.5 text-blue-600 rounded focus:ring-blue-500" />
                                    <span className="text-[13px] text-gray-700 leading-relaxed">
                                        By continuing, you agree to PaisaCred's <a href="#" className="text-blue-600 hover:underline">Credit Report Terms of Use</a>,
                                        <a href="#" className="text-blue-600 hover:underline"> Terms and Conditions</a>,
                                        <a href="#" className="text-blue-600 hover:underline"> Privacy Policy</a>, and authorize contact via Call, SMS, Email
                                    </span>
                                </label>
                                {!consentChecked && step === 3 && <span className="text-xs text-red-600 block mt-2">Please accept the terms to continue</span>}
                            </div>
                        </div>
                    )}

                    {/* Step 4: Offers */}
                    {step === 4 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-center text-gray-800">Available Loan Offers</h3>
                            {loadingOffers ? (
                                <div className="text-center py-8">
                                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
                                    <p className="text-gray-500 mt-2">Loading offers...</p>
                                </div>
                            ) : offers.length > 0 ? (
                                <div className="space-y-3 max-h-96 overflow-y-auto">
                                    {offers.map((offer, idx) => (
                                        <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition">
                                            <div className="flex items-center gap-3 mb-2">
                                                <img src={offer.lenderLogo} alt={offer.lenderName} className="w-12 h-12 object-contain" onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=Bank'; }} />
                                                <h4 className="font-semibold text-gray-800">{offer.lenderName}</h4>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <span className="text-gray-600">Amount:</span>
                                                <span className="font-medium text-gray-800">₹{parseInt(offer.offerAmountUpTo).toLocaleString('en-IN')}</span>
                                                <span className="text-gray-600">Tenure:</span>
                                                <span className="text-gray-800">{offer.offerTenure}</span>
                                                <span className="text-gray-600">Interest Rate:</span>
                                                <span className="text-gray-800">{offer.offerInterestRate}</span>
                                                <span className="text-gray-600">Processing Fees:</span>
                                                <span className="text-gray-800">{offer.offerProcessingFees}</span>
                                            </div>
                                            <div className="mt-3">
                                                <span className={`text-sm px-2 py-1 rounded ${offer.status === 'Application Started' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{offer.status}</span>
                                            </div>
                                            {offer.offerLink && (
                                                <a href={offer.offerLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                                                    Continue Application
                                                </a>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-gray-500">No offers available at the moment. Please try again later.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Nav Buttons */}
                    <div className="flex gap-3 mt-6">
                        {step > 1 && step < 4 && (
                            <button type="button" onClick={handleBack} className="flex-1 border-2 border-blue-600 text-blue-600 py-2.5 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition duration-200">Back</button>
                        )}
                        {step < 3 && (
                            <button type="button" onClick={handleNext} className="flex-1 bg-blue-600 text-white py-2.5 rounded-full font-semibold hover:bg-blue-700 transition duration-200">Next</button>
                        )}
                        {step === 3 && (
                            <button type="button" onClick={handleNext} disabled={loading} className="flex-1 bg-blue-600 text-white py-2.5 rounded-full font-semibold hover:bg-blue-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
                                {loading ? 'Processing...' : 'Submit Application'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicationForm;