import React, { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// ─── Number → Words ───────────────────────────────────────────────────────────
const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

const toWords = (num) => {
    const n = parseInt(num);
    if (!n || n <= 0) return '';
    if (n >= 10000000) return `${(n / 10000000).toFixed(2).replace(/\.?0+$/, '')} Crore`;
    if (n >= 100000) return `${(n / 100000).toFixed(2).replace(/\.?0+$/, '')} Lakh`;
    if (n >= 1000) {
        const th = Math.floor(n / 1000);
        const rem = n % 1000;
        return `${toWords(th)} Thousand${rem ? ' ' + toWords(rem) : ''}`.trim();
    }
    if (n >= 100) return `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? ' ' + toWords(n % 100) : ''}`.trim();
    if (n >= 20) return `${tens[Math.floor(n / 10)]}${n % 10 ? ' ' + ones[n % 10] : ''}`.trim();
    return ones[n];
};

const numToWords = (val) => {
    const n = parseInt(val);
    if (!n || n <= 0) return '';
    const w = toWords(n);
    return w ? `₹ ${w} Rupees` : '';
};

// ─── Component ────────────────────────────────────────────────────────────────
const ApplyNow = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [selectedProfile, setSelectedProfile] = useState('salaried');
    const [selectedLoanType, setSelectedLoanType] = useState('fresh-loan');
    const [whatsappChecked, setWhatsappChecked] = useState(true);
    const [termsChecked, setTermsChecked] = useState(true); // ✅ Default checked = true

    const [panLoading, setPanLoading] = useState(false);
    const [panSuccess, setPanSuccess] = useState(false);
    const [isPanLocked, setIsPanLocked] = useState(false);

    const [pincodeLoading, setPincodeLoading] = useState(false);
    const [pincodeCity, setPincodeCity] = useState('');
    const [pincodeState, setPincodeState] = useState('');
    const [officePincodeLoading, setOfficePincodeLoading] = useState(false);
    const [officePincodeCity, setOfficePincodeCity] = useState('');

    const [formData, setFormData] = useState({
        firstName: '', lastName: '', pan: '', dob: '',
        email: '', mobileNumber: '', pincode: '', city: '', state: '',
        monthlyIncome: '', loanAmount: '', creditScoreClass: '',
        employerName: '', officePincode: '', officeCity: '',
        businessRegistrationType: '', residenceType: '',
        businessCurrentTurnover: '', businessYears: '', businessAccount: '0'
    });

    const [errors, setErrors] = useState({});

    const fontStyle = `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap');
        * { font-family: 'Montserrat', sans-serif; }
        .locked-field { background: #f3f4f6 !important; cursor: not-allowed !important; color: #6b7280; }
        .words-hint { font-size: 11px; color: #2563eb; margin-top: 3px; font-weight: 500; min-height: 16px; }
    `;

    // ─── Validators ───────────────────────────────────────────────────────────
    const validatePAN = (pan) => {
        if (!pan) return 'PAN number is required';
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase())) return 'Invalid PAN format (e.g., ABCDE1234F)';
        return '';
    };
    const validateName = (name, label) => {
        if (!name) return `${label} is required`;
        if (name.length < 2) return `${label} must be at least 2 characters`;
        if (!/^[a-zA-Z\s'-]+$/.test(name)) return `${label} can only contain letters`;
        return '';
    };
    const validateEmail = (email) => {
        if (!email) return 'Email is required';
        if (!/^\S+@\S+\.\S+$/.test(email)) return 'Enter a valid email address';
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
        const birth = new Date(dob), today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
        if (age < 18) return 'You must be at least 18 years old';
        if (age > 100) return 'Please enter a valid date of birth';
        return '';
    };
    const validateMonthlyIncome = (income) => {
        if (!income) return 'Monthly income is required';
        const n = parseInt(income);
        if (n < 15000) return 'Minimum monthly income required is ₹15,000';
        if (n > 10000000) return 'Monthly income seems too high';
        return '';
    };
    const validateLoanAmount = (amount) => {
        if (!amount) return 'Loan amount is required';
        const n = parseInt(amount);
        if (n < 10000) return 'Minimum loan amount is ₹10,000';
        if (n > 10000000) return 'Maximum loan amount is ₹1 Crore';
        return '';
    };
    const validateEmployerName = (name) => {
        if (selectedProfile === 'salaried' && !name) return 'Employer name is required';
        return '';
    };
    const validateOfficePincode = (pincode) => {
        if (selectedProfile === 'salaried' && !pincode) return 'Office pincode is required';
        if (pincode && !/^\d{6}$/.test(pincode)) return 'Enter valid 6-digit pincode';
        return '';
    };
    const validateBusinessRegistration = (type) => {
        if (selectedProfile === 'self-employed' && !type) return 'Business registration type is required';
        return '';
    };

    // ─── India Post Pincode API ───────────────────────────────────────────────
    const fetchPincodeDetails = useCallback(async (pincode, field = 'pincode') => {
        if (!/^\d{6}$/.test(pincode)) return;
        const isOffice = field === 'officePincode';
        isOffice ? setOfficePincodeLoading(true) : setPincodeLoading(true);
        try {
            const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
            const data = await res.json();
            if (data?.[0]?.Status === 'Success' && data[0].PostOffice?.length > 0) {
                const po = data[0].PostOffice[0];
                const city = po.District || po.Name || '';
                const state = po.State || '';
                if (isOffice) {
                    setOfficePincodeCity(city);
                    setFormData(prev => ({ ...prev, officeCity: city }));
                    setErrors(prev => ({ ...prev, officePincode: '' }));
                } else {
                    setPincodeCity(city);
                    setPincodeState(state);
                    setFormData(prev => ({ ...prev, city, state }));
                    setErrors(prev => ({ ...prev, pincode: '' }));
                }
            } else {
                const msg = 'Invalid pincode or no data found';
                isOffice ? setErrors(prev => ({ ...prev, officePincode: msg })) : setErrors(prev => ({ ...prev, pincode: msg }));
            }
        } catch {
            const msg = 'Could not verify pincode';
            isOffice ? setErrors(prev => ({ ...prev, officePincode: msg })) : setErrors(prev => ({ ...prev, pincode: msg }));
        } finally {
            isOffice ? setOfficePincodeLoading(false) : setPincodeLoading(false);
        }
    }, []);

    // ─── PAN Fetch ────────────────────────────────────────────────────────────
    const fetchPanDetails = useCallback(async (panNumber) => {
        if (panNumber.length !== 10 || validatePAN(panNumber)) return;
        setPanLoading(true);
        try {
            const res = await fetch(`http://localhost/web/pan.php?pan=${panNumber.toUpperCase()}`);
            const data = await res.json();
            if (data.success && data.data?.panDetails) {
                const { firstName = '', lastName = '', dob = '' } = data.data.panDetails;
                if (firstName && lastName) {
                    const formattedDob = dob.includes('/') ? dob.split('/').reverse().join('-') : dob;
                    setFormData(prev => ({ ...prev, firstName, lastName, ...(dob ? { dob: formattedDob } : {}) }));
                    setPanSuccess(true);
                    setIsPanLocked(true);
                    setErrors(prev => ({ ...prev, pan: '', firstName: '', lastName: '', dob: '' }));
                }
            }
        } catch (err) {
            console.error('PAN fetch error:', err);
        } finally {
            setPanLoading(false);
        }
    }, []);

    // ─── Handlers ─────────────────────────────────────────────────────────────
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'checkbox' ? (checked ? '1' : '0') : value;
        setFormData(prev => ({ ...prev, [name]: val }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
        if (name === 'pan' && value.length === 10 && !isPanLocked) fetchPanDetails(value);
        if (name === 'pincode' && value.length === 6) fetchPincodeDetails(value, 'pincode');
        if (name === 'officePincode' && value.length === 6) fetchPincodeDetails(value, 'officePincode');
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        let error = '';
        switch (name) {
            case 'firstName': error = validateName(value, 'First name'); break;
            case 'lastName': error = validateName(value, 'Last name'); break;
            case 'pan': error = validatePAN(value); break;
            case 'dob': error = validateDOB(value); break;
            case 'email': error = validateEmail(value); break;
            case 'mobileNumber': error = validateMobile(value); break;
            case 'pincode': error = validatePincode(value); break;
            case 'monthlyIncome': error = validateMonthlyIncome(value); break;
            case 'loanAmount': error = validateLoanAmount(value); break;
            case 'employerName': error = validateEmployerName(value); break;
            case 'officePincode': error = validateOfficePincode(value); break;
            case 'businessRegistrationType': error = validateBusinessRegistration(value); break;
            default: break;
        }
        if (error) setErrors(prev => ({ ...prev, [name]: error }));
    };

    const validateStep1 = () => {
        const e = {};
        e.firstName = validateName(formData.firstName, 'First name');
        e.lastName = validateName(formData.lastName, 'Last name');
        e.pan = validatePAN(formData.pan);
        e.dob = validateDOB(formData.dob);
        e.email = validateEmail(formData.email);
        e.mobileNumber = validateMobile(formData.mobileNumber);
        e.pincode = validatePincode(formData.pincode);
        setErrors(e);
        return !Object.values(e).some(v => v !== '');
    };

    const validateStep2 = () => {
        const e = {};
        e.monthlyIncome = validateMonthlyIncome(formData.monthlyIncome);
        e.loanAmount = validateLoanAmount(formData.loanAmount);
        if (selectedProfile === 'salaried') {
            if (!formData.employerName) e.employerName = 'Employer name is required';
            if (!formData.officePincode) e.officePincode = 'Office pincode is required';
            else if (!/^\d{6}$/.test(formData.officePincode)) e.officePincode = 'Enter valid 6-digit pincode';
        } else {
            if (!formData.businessRegistrationType) e.businessRegistrationType = 'Business registration type is required';
            if (formData.businessRegistrationType && parseInt(formData.businessRegistrationType) !== 8) {
                if (!formData.residenceType) e.residenceType = 'Residence type is required';
                if (!formData.businessCurrentTurnover) e.businessCurrentTurnover = 'Business turnover is required';
                if (!formData.businessYears) e.businessYears = 'Years in business is required';
            }
        }

        // Terms validation removed since it's checked by default
        setErrors(e);
        return !Object.values(e).some(v => v !== '');
    };

    const nextStep = () => {
        if (validateStep1()) {
            setCurrentStep(2);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const firstErr = document.querySelector('.border-red-400');
            if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const prevStep = () => {
        setCurrentStep(1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Go back to home
    const goBack = () => {
        navigate('/');
    };

    // ─── Submit ───────────────────────────────────────────────────────────────
    const createLead = async () => {
        setSubmitting(true);
        const urlParams = new URLSearchParams(window.location.search);
        const payload = {
            firstName: formData.firstName, lastName: formData.lastName,
            mobileNumber: formData.mobileNumber, email: formData.email,
            pan: formData.pan.toUpperCase(), dob: formData.dob,
            pincode: formData.pincode, city: formData.city, state: formData.state,
            monthlyIncome: parseInt(formData.monthlyIncome),
            loanAmount: parseInt(formData.loanAmount),
            employmentStatus: selectedProfile === 'salaried' ? 1 : 2,
            consumerConsentDate: new Date().toISOString().slice(0, 19).replace('T', ' '),
            consumerConsentIp: '0.0.0.0',
            creditScoreClass: formData.creditScoreClass ? parseInt(formData.creditScoreClass) : null,
            loanType: selectedLoanType,
            whatsappUpdates: whatsappChecked ? 1 : 0,
            utm_source: urlParams.get('utm_source') || '',
            utm_medium: urlParams.get('utm_medium') || '',
            utm_campaign: urlParams.get('utm_campaign') || '',
            utm_term: urlParams.get('utm_term') || '',
            utm_content: urlParams.get('utm_content') || '',
            gclid: urlParams.get('gclid') || ''
        };

        if (selectedProfile === 'salaried') {
            payload.employerName = formData.employerName;
            payload.officePincode = formData.officePincode;
            payload.officeCity = formData.officeCity;
        } else {
            payload.businessRegistrationType = parseInt(formData.businessRegistrationType);
            if (parseInt(formData.businessRegistrationType) !== 8) {
                payload.residenceType = parseInt(formData.residenceType);
                payload.businessCurrentTurnover = parseInt(formData.businessCurrentTurnover);
                payload.businessYears = parseInt(formData.businessYears);
                payload.businessAccount = parseInt(formData.businessAccount);
            }
        }

        try {
            const res = await fetch('http://localhost/web/create-lead.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.success) {
                navigate(`/loan-offers?leadId=${data.leadId}`);
            } else {
                alert(data.message || 'Failed to create application. Please try again.');
                setSubmitting(false);
            }
        } catch {
            alert('Network error. Please check your connection and try again.');
            setSubmitting(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateStep2()) {
            await createLead();
        } else {
            const firstErr = document.querySelector('.border-red-400');
            if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const progressPercent = currentStep === 1 ? 45 : 90;

    // ─── UI Helpers ───────────────────────────────────────────────────────────
    const ic = (field) =>
        `w-full border rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-primary focus:border-primary text-[14px] transition-colors ${errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
        }`;

    const ErrMsg = ({ field }) =>
        errors[field] ? <p className="text-red-500 text-[11px] mt-1">{errors[field]}</p> : null;

    const Label = ({ children }) => (
        <label className="block text-[11px] sm:text-[12px] font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            {children}
        </label>
    );

    const showSelfExtras = selectedProfile === 'self-employed'
        && formData.businessRegistrationType
        && parseInt(formData.businessRegistrationType) !== 8;

    return (
        <>
            <style>{fontStyle}</style>
            <main className="min-h-screen bg-white">
                <div className="flex min-h-screen flex-col lg:flex-row">

                    {/* LEFT — sticky full-height panel */}
                    <div className="hidden lg:block lg:w-[44%] xl:w-[40%] bg-primary sticky top-0 h-screen overflow-hidden">
                        <img alt="" aria-hidden="true"
                            className="absolute bottom-0 left-0 w-full object-contain brightness-0 invert opacity-[0.15] pointer-events-none select-none"
                            src="https://d2gvxogasgbiss.cloudfront.net/com/images/ApplynowIllustration1.svg" />
                        <div className="relative z-10 flex flex-col h-full px-8 xl:px-10 py-8 xl:py-10">
                            <Link to="/" className="block w-fit mb-10">
                                <img alt="PaisaCred" loading="lazy" width="170" height="52"
                                    className="filter brightness-0 invert"
                                    src="https://res.cloudinary.com/dvsndenmu/image/upload/v1779538037/atfrp7sio6haput1rd4n.png" />
                            </Link>
                            <h1 className="text-white text-[20px] xl:text-[24px] font-bold leading-snug mb-8">
                                Apply, Get Approval,<br />Borrow Loans with Ease —<br />
                                <span className="font-light opacity-90">In Just 4 Steps</span>
                            </h1>
                            <div className="flex-1 space-y-4">
                                {[
                                    { icon: 'listIcon1.svg', text: 'Quick & Easy Personal Loans — Interest Rates starting @9.99%' },
                                    { icon: 'listIcon2.svg', text: 'Expand Your Business with Quick Approval Business Loans' },
                                    { icon: 'listIcon3.svg', text: 'Save Up To 50% with Loan Consolidation — Pay Just 1 EMI' },
                                    { icon: 'listIcon4.svg', text: 'No Interest Till Amount Used — Apply for Overdraft Loan' },
                                ].map(({ icon, text }) => (
                                    <div key={icon} className="flex gap-3 items-start">
                                        <img alt="" width="34" height="34" className="shrink-0 mt-0.5"
                                            src={`https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/${icon}`} />
                                        <p className="text-white/85 text-[13px] xl:text-[14px] font-medium leading-snug">{text}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 mt-6">
                                <div className="grid grid-cols-4 gap-1">
                                    {[
                                        { img: 'HandShakeNew.png', stat: '10 Lacs+', label: 'Customers' },
                                        { img: 'RatingStar.svg', stat: '4.7/5', label: 'Rating' },
                                        { img: 'Map.png', stat: '10,000+', label: 'Pincodes' },
                                        { img: 'MoneyNew.png', stat: '2000 Cr+', label: 'Disbursed' },
                                    ].map(({ img, stat, label }) => (
                                        <div key={label} className="flex flex-col items-center text-center">
                                            <img alt={label} width="40" height="40" className="mb-1.5"
                                                src={`https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/${img}`} />
                                            <span className="text-white font-bold text-[13px] xl:text-[15px] whitespace-nowrap">{stat}</span>
                                            <span className="text-white/65 text-[10px]">{label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — scrollable form */}
                    <div className="flex-1 bg-white overflow-y-auto">
                        <div className="max-w-[560px] mx-auto px-4 sm:px-8 lg:px-10 py-8">
                            {/* Back Button on Top */}
                            <div className="mb-4">
                                <button
                                    type="button"
                                    onClick={goBack}
                                    className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors group"
                                >
                                    <svg className="w-5 h-5 transform rotate-90 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                    <span className="text-sm font-medium">Back to Home</span>
                                </button>
                            </div>

                            <div className="lg:hidden mb-6">
                                <Link to="/">
                                    <img alt="PaisaCred" width="130" height="42"
                                        src="https://res.cloudinary.com/dvsndenmu/image/upload/v1779538037/atfrp7sio6haput1rd4n.png" />
                                </Link>
                            </div>

                            {/* Progress Bar */}
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                                </div>
                                <span className="text-[11px] text-gray-400 font-semibold whitespace-nowrap">
                                    Step {currentStep} of 2
                                </span>
                                <img alt="coins" width="30" height="20" src="https://d2gvxogasgbiss.cloudfront.net/com/images/coins.svg" />
                            </div>

                            <form onSubmit={handleSubmit}>
                                {/* STEP 1: Personal Information */}
                                {currentStep === 1 && (
                                    <>
                                        <h2 className="text-[20px] sm:text-[22px] font-bold text-gray-900 mb-6">
                                            Personal Information
                                        </h2>
                                        <div className="space-y-5">
                                            {/* Work Profile */}
                                            <div>
                                                <Label>Current Work Profile <span className="text-red-500">*</span></Label>
                                                <div className="grid grid-cols-2 gap-3 mt-1">
                                                    <button type="button"
                                                        onClick={() => { setSelectedProfile('salaried'); setErrors({}); }}
                                                        className={`h-[46px] rounded-xl border-2 flex items-center justify-center gap-2 font-semibold text-[13px] transition-all ${selectedProfile === 'salaried' ? 'border-primary bg-blue-50 text-primary' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                                                            }`}>
                                                        <img alt="Salaried" width="18" height="18" src="https://d2gvxogasgbiss.cloudfront.net/com/images/salariedIcon.svg" />
                                                        Salaried
                                                    </button>
                                                    <button type="button"
                                                        onClick={() => { setSelectedProfile('self-employed'); setErrors({}); }}
                                                        className={`h-[46px] rounded-xl border-2 flex items-center justify-center gap-2 font-semibold text-[13px] transition-all ${selectedProfile === 'self-employed' ? 'border-primary bg-blue-50 text-primary' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                                                            }`}>
                                                        <img alt="Self-Employed" width="18" height="18" src="https://d2gvxogasgbiss.cloudfront.net/com/images/selfEmployedIcon.svg" />
                                                        Self-Employed
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Loan Category */}
                                            <div>
                                                <Label>Loan Category <span className="text-red-500">*</span></Label>
                                                <select value={selectedLoanType} onChange={e => setSelectedLoanType(e.target.value)}
                                                    className="w-full h-[46px] rounded-xl border border-gray-300 px-3 text-[14px] bg-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary mt-1">
                                                    <option value="fresh-loan">Fresh Loan</option>
                                                    <option value="debt-consolidation">Loan Consolidation</option>
                                                    <option value="overdraft-loan">Overdraft Loan</option>
                                                </select>
                                            </div>

                                            {/* PAN */}
                                            <div>
                                                <Label>PAN Number <span className="text-red-500">*</span> <span className="text-gray-400 ml-1 font-normal normal-case tracking-normal">(auto-fills name & DOB)</span></Label>
                                                <div className="relative mt-1">
                                                    <input name="pan" placeholder="ABCDE1234F" maxLength="10" disabled={isPanLocked}
                                                        className={`w-full border rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-primary text-[14px] uppercase pr-20 transition-colors ${panSuccess ? 'border-green-400 bg-green-50' : errors.pan ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
                                                            } ${isPanLocked ? 'locked-field' : ''}`}
                                                        value={formData.pan} onChange={handleChange} onBlur={handleBlur} />
                                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                                        {panLoading && <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />}
                                                        {panSuccess && !panLoading && (
                                                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        )}
                                                        {isPanLocked && (
                                                            <button type="button" className="text-[11px] text-primary underline font-semibold"
                                                                onClick={() => { setIsPanLocked(false); setPanSuccess(false); setFormData(prev => ({ ...prev, pan: '', firstName: '', lastName: '', dob: '' })); }}>
                                                                Edit
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                                <ErrMsg field="pan" />
                                                {panSuccess && <p className="text-green-600 text-[11px] mt-1 font-medium">✓ PAN verified — name & DOB locked</p>}
                                            </div>

                                            {/* First & Last Name */}
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label>First Name <span className="text-red-500">*</span></Label>
                                                    <input name="firstName" placeholder="First name" disabled={isPanLocked}
                                                        className={`${ic('firstName')} mt-1 ${isPanLocked ? 'locked-field' : ''}`}
                                                        value={formData.firstName} onChange={handleChange} onBlur={handleBlur} />
                                                    <ErrMsg field="firstName" />
                                                </div>
                                                <div>
                                                    <Label>Last Name <span className="text-red-500">*</span></Label>
                                                    <input name="lastName" placeholder="Last name" disabled={isPanLocked}
                                                        className={`${ic('lastName')} mt-1 ${isPanLocked ? 'locked-field' : ''}`}
                                                        value={formData.lastName} onChange={handleChange} onBlur={handleBlur} />
                                                    <ErrMsg field="lastName" />
                                                </div>
                                            </div>

                                            {/* DOB & Email */}
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label>Date of Birth <span className="text-red-500">*</span></Label>
                                                    <input type="date" name="dob" disabled={isPanLocked}
                                                        className={`${ic('dob')} mt-1 ${isPanLocked ? 'locked-field' : ''}`}
                                                        value={formData.dob} onChange={handleChange} onBlur={handleBlur} />
                                                    <ErrMsg field="dob" />
                                                </div>
                                                <div>
                                                    <Label>Email ID <span className="text-red-500">*</span></Label>
                                                    <input type="email" name="email" placeholder="you@email.com"
                                                        className={`${ic('email')} mt-1`}
                                                        value={formData.email} onChange={handleChange} onBlur={handleBlur} />
                                                    <ErrMsg field="email" />
                                                </div>
                                            </div>

                                            {/* Mobile & Pincode */}
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <Label>Mobile Number <span className="text-red-500">*</span></Label>
                                                    <input type="tel" name="mobileNumber" placeholder="9876543210" maxLength="10"
                                                        className={`${ic('mobileNumber')} mt-1`}
                                                        value={formData.mobileNumber} onChange={handleChange} onBlur={handleBlur} />
                                                    <ErrMsg field="mobileNumber" />
                                                </div>
                                                <div>
                                                    <Label>Residence Pincode <span className="text-red-500">*</span></Label>
                                                    <div className="relative mt-1">
                                                        <input name="pincode" placeholder="110001" maxLength="6"
                                                            className={`${ic('pincode')} pr-10`}
                                                            value={formData.pincode} onChange={handleChange} onBlur={handleBlur} />
                                                        {pincodeLoading && (
                                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                                        )}
                                                    </div>
                                                    {pincodeCity && !errors.pincode && (
                                                        <p className="text-[11px] text-green-600 mt-1 font-medium">📍 {pincodeCity}, {pincodeState}</p>
                                                    )}
                                                    <ErrMsg field="pincode" />
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* STEP 2: Income & Employment */}
                                {currentStep === 2 && (
                                    <>
                                        <h2 className="text-[20px] sm:text-[22px] font-bold text-gray-900 mb-6">
                                            Income & Employment Details
                                        </h2>
                                        <div className="space-y-5">
                                            {/* Monthly Income */}
                                            <div>
                                                <Label>Monthly Income (₹) <span className="text-red-500">*</span></Label>
                                                <input type="number" name="monthlyIncome" placeholder="e.g. 50000"
                                                    className={`${ic('monthlyIncome')} mt-1`}
                                                    value={formData.monthlyIncome} onChange={handleChange} onBlur={handleBlur} />
                                                <div className="words-hint">{numToWords(formData.monthlyIncome)}</div>
                                                <ErrMsg field="monthlyIncome" />
                                            </div>

                                            {/* Loan Amount */}
                                            <div>
                                                <Label>Required Loan Amount (₹) <span className="text-red-500">*</span></Label>
                                                <input type="number" name="loanAmount" placeholder="e.g. 300000"
                                                    className={`${ic('loanAmount')} mt-1`}
                                                    value={formData.loanAmount} onChange={handleChange} onBlur={handleBlur} />
                                                <div className="words-hint">{numToWords(formData.loanAmount)}</div>
                                                <ErrMsg field="loanAmount" />
                                            </div>

                                            {/* Credit Score */}
                                            <div>
                                                <Label>Credit Score Class <span className="text-gray-400 font-normal normal-case tracking-normal">(optional)</span></Label>
                                                <select name="creditScoreClass"
                                                    className="w-full border border-gray-300 rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-primary focus:border-primary text-[14px] bg-white mt-1"
                                                    value={formData.creditScoreClass} onChange={handleChange}>
                                                    <option value="">Select Credit Score</option>
                                                    <option value="1">Prime (730+)</option>
                                                    <option value="2">Near Prime (680-729)</option>
                                                    <option value="3">Sub-Prime (below 680)</option>
                                                </select>
                                            </div>

                                            {/* SALARIED FIELDS */}
                                            {selectedProfile === 'salaried' && (
                                                <>
                                                    <div>
                                                        <Label>Employer Name <span className="text-red-500">*</span></Label>
                                                        <input name="employerName" placeholder="Company name"
                                                            className={`${ic('employerName')} mt-1`}
                                                            value={formData.employerName} onChange={handleChange} onBlur={handleBlur} />
                                                        <ErrMsg field="employerName" />
                                                    </div>
                                                    <div>
                                                        <Label>Office Pincode <span className="text-red-500">*</span></Label>
                                                        <div className="relative mt-1">
                                                            <input name="officePincode" placeholder="Office area pincode" maxLength="6"
                                                                className={`${ic('officePincode')} pr-10`}
                                                                value={formData.officePincode} onChange={handleChange} onBlur={handleBlur} />
                                                            {officePincodeLoading && (
                                                                <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                                            )}
                                                        </div>
                                                        {officePincodeCity && !errors.officePincode && (
                                                            <p className="text-[11px] text-green-600 mt-1 font-medium">📍 {officePincodeCity}</p>
                                                        )}
                                                        <ErrMsg field="officePincode" />
                                                    </div>
                                                </>
                                            )}

                                            {/* SELF-EMPLOYED FIELDS */}
                                            {selectedProfile === 'self-employed' && (
                                                <>
                                                    <div>
                                                        <Label>Business Registration Type <span className="text-red-500">*</span></Label>
                                                        <select name="businessRegistrationType"
                                                            className={`w-full border rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-primary focus:border-primary text-[14px] bg-white mt-1 ${errors.businessRegistrationType ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                                                            value={formData.businessRegistrationType} onChange={handleChange} onBlur={handleBlur}>
                                                            <option value="">Select type</option>
                                                            <option value="1">GST</option>
                                                            <option value="2">Shop & Establishment</option>
                                                            <option value="3">Municipal Corporation</option>
                                                            <option value="4">Palika Gramapanchayat</option>
                                                            <option value="5">Udyog Aadhar</option>
                                                            <option value="6">Drugs License</option>
                                                            <option value="7">Other</option>
                                                            <option value="8">No business proof</option>
                                                        </select>
                                                        <ErrMsg field="businessRegistrationType" />
                                                    </div>

                                                    {showSelfExtras && (
                                                        <>
                                                            <div>
                                                                <Label>Residence Type <span className="text-red-500">*</span></Label>
                                                                <select name="residenceType"
                                                                    className={`w-full border rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-primary text-[14px] bg-white mt-1 ${errors.residenceType ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                                                                    value={formData.residenceType} onChange={handleChange} onBlur={handleBlur}>
                                                                    <option value="">Select</option>
                                                                    <option value="1">Rented</option>
                                                                    <option value="2">Owned</option>
                                                                </select>
                                                                <ErrMsg field="residenceType" />
                                                            </div>
                                                            <div>
                                                                <Label>Business Turnover <span className="text-red-500">*</span></Label>
                                                                <select name="businessCurrentTurnover"
                                                                    className={`w-full border rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-primary text-[14px] bg-white mt-1 ${errors.businessCurrentTurnover ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                                                                    value={formData.businessCurrentTurnover} onChange={handleChange} onBlur={handleBlur}>
                                                                    <option value="">Select</option>
                                                                    <option value="1">Up to 6 Lacs</option>
                                                                    <option value="2">6–12 Lacs</option>
                                                                    <option value="3">12–20 Lacs</option>
                                                                    <option value="4">Above 20 Lacs</option>
                                                                </select>
                                                                <ErrMsg field="businessCurrentTurnover" />
                                                            </div>
                                                            <div>
                                                                <Label>Years in Business <span className="text-red-500">*</span></Label>
                                                                <select name="businessYears"
                                                                    className={`w-full border rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-primary text-[14px] bg-white mt-1 ${errors.businessYears ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                                                                    value={formData.businessYears} onChange={handleChange} onBlur={handleBlur}>
                                                                    <option value="">Select</option>
                                                                    <option value="1">Less than 1 year</option>
                                                                    <option value="2">1–2 years</option>
                                                                    <option value="3">More than 2 years</option>
                                                                </select>
                                                                <ErrMsg field="businessYears" />
                                                            </div>
                                                            <label className="flex items-center gap-3 cursor-pointer">
                                                                <input type="checkbox" name="businessAccount"
                                                                    checked={formData.businessAccount === '1'}
                                                                    onChange={handleChange}
                                                                    className="w-4 h-4 accent-primary" />
                                                                <span className="text-[13px] text-gray-700">
                                                                    I have a current account in the name of business
                                                                </span>
                                                            </label>
                                                        </>
                                                    )}
                                                </>
                                            )}

                                            {/* Terms - Default Checked */}
                                            <div className="pt-1">
                                                <label className="flex items-start gap-2.5 cursor-pointer">
                                                    <input
                                                        id="terms"
                                                        type="checkbox"
                                                        checked={termsChecked}
                                                        className="w-4 h-4 mt-0.5 text-primary border-gray-300 rounded focus:ring-primary focus:ring-1 focus:ring-offset-0"
                                                        onChange={(e) => {
                                                            setTermsChecked(e.target.checked);
                                                            if (e.target.checked) setErrors(prev => ({ ...prev, terms: '' }));
                                                        }}
                                                    />
                                                    <span className="text-[11px] text-gray-500 leading-relaxed">
                                                        By continuing, you agree to PaisaCred's{' '}
                                                        <Link to="/terms" className="text-primary hover:underline font-medium">Terms & Conditions</Link> and{' '}
                                                        <Link to="/privacy" className="text-primary hover:underline font-medium">Privacy Policy</Link>
                                                        <span className="text-red-500"> *</span>
                                                    </span>
                                                </label>
                                                {errors.terms && <p className="text-red-500 text-[11px] mt-1">{errors.terms}</p>}
                                            </div>

                                            {/* WhatsApp toggle */}
                                            <div className="flex items-center gap-3">
                                                <label className="relative inline-flex items-center cursor-pointer gap-3">
                                                    <input type="checkbox" className="sr-only"
                                                        checked={whatsappChecked}
                                                        onChange={e => setWhatsappChecked(e.target.checked)} />
                                                    <span className={`relative inline-block w-10 h-6 rounded-full transition-colors duration-200 ${whatsappChecked ? 'bg-green-400' : 'bg-gray-300'}`}>
                                                        <span className={`absolute top-[2px] left-[2px] w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${whatsappChecked ? 'translate-x-4' : 'translate-x-0'}`} />
                                                    </span>
                                                    <span className="text-[13px] text-gray-600">Send updates on WhatsApp</span>
                                                </label>
                                                <img alt="WhatsApp" width="16" height="16"
                                                    src="https://d2gvxogasgbiss.cloudfront.net/com/images/PPCPage/whatsappIcon.svg" />
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Navigation Buttons */}
                                <div className="flex gap-3 pt-6 pb-8">
                                    {currentStep === 2 && (
                                        <button type="button" onClick={prevStep}
                                            className="flex-1 border-2 border-primary text-primary rounded-full py-3 text-[15px] font-bold hover:bg-blue-50 transition-all">
                                            ← Back
                                        </button>
                                    )}
                                    {currentStep === 1 ? (
                                        <button type="button" onClick={nextStep}
                                            className="flex-1 bg-primary text-white rounded-full py-3 text-[15px] font-bold hover:bg-blue-700 transition-all shadow-md shadow-primary/30">
                                            Next: Income Details →
                                        </button>
                                    ) : (
                                        <button type="submit" disabled={submitting}
                                            className="flex-1 bg-primary text-white rounded-full py-3 text-[15px] font-bold hover:bg-blue-700 transition-all disabled:opacity-50 shadow-md shadow-primary/30">
                                            {submitting ? (
                                                <span className="flex items-center justify-center gap-2">
                                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                    </svg>
                                                    Processing…
                                                </span>
                                            ) : 'Submit Application →'}
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default ApplyNow;