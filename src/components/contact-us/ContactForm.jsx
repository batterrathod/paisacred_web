import React, { useState } from 'react';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        mobileNumber: '',
        queryType: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
        // Clear submit status when user starts typing
        if (submitStatus.message) {
            setSubmitStatus({ type: '', message: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        } else if (formData.fullName.trim().length < 2) {
            newErrors.fullName = 'Name must be at least 2 characters';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        
        if (!formData.mobileNumber.trim()) {
            newErrors.mobileNumber = 'Mobile number is required';
        } else if (!/^\d{10}$/.test(formData.mobileNumber)) {
            newErrors.mobileNumber = 'Mobile number must be exactly 10 digits';
        }
        
        if (!formData.queryType.trim()) {
            newErrors.queryType = 'Query type is required';
        }
        
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            // Scroll to first error
            const firstError = document.querySelector('.border-red-500');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        setIsSubmitting(true);
        setSubmitStatus({ type: '', message: '' });
        
        try {
            const response = await fetch('http://localhost/web/contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const data = await response.json();
            
            if (data.success) {
                setSubmitStatus({
                    type: 'success',
                    message: data.message || 'Thank you for contacting us! We will get back to you soon.'
                });
                // Reset form
                setFormData({
                    fullName: '',
                    email: '',
                    mobileNumber: '',
                    queryType: '',
                    message: ''
                });
            } else {
                if (data.errors) {
                    // Handle validation errors from server
                    const serverErrors = {};
                    data.errors.forEach(error => {
                        if (error.includes('fullName')) serverErrors.fullName = error;
                        else if (error.includes('email')) serverErrors.email = error;
                        else if (error.includes('mobileNumber')) serverErrors.mobileNumber = error;
                        else if (error.includes('queryType')) serverErrors.queryType = error;
                        else if (error.includes('message')) serverErrors.message = error;
                    });
                    setErrors(serverErrors);
                    setSubmitStatus({
                        type: 'error',
                        message: 'Please fix the errors above and try again.'
                    });
                } else {
                    setSubmitStatus({
                        type: 'error',
                        message: data.error || 'Something went wrong. Please try again later.'
                    });
                }
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus({
                type: 'error',
                message: 'Network error. Please check your connection and try again.'
            });
        } finally {
            setIsSubmitting(false);
            
            // Clear success message after 5 seconds
            if (submitStatus.type === 'success') {
                setTimeout(() => {
                    setSubmitStatus({ type: '', message: '' });
                }, 5000);
            }
        }
    };

    const characterCount = formData.message.length;

    return (
        <div className="order-1 lg:order-2 bg-white border border-blue-200/60 rounded-2xl p-6 lg:p-8">
            {/* Success/Error Message */}
            {submitStatus.message && (
                <div className={`mb-6 p-4 rounded-lg ${
                    submitStatus.type === 'success' 
                        ? 'bg-green-50 border border-green-200 text-green-700' 
                        : 'bg-red-50 border border-red-200 text-red-700'
                }`}>
                    {submitStatus.message}
                </div>
            )}
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-[32px]">
                <div className="flex flex-col">
                    {/* Full Name */}
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="fullName" className="text-[14px] text-gray-700 font-medium">
                            Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="fullName"
                            name="fullName"
                            placeholder="Enter Your Full Name"
                            className={`w-full px-4 py-3 border rounded-lg text-[14px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary h-[45px] transition-colors ${
                                errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                            }`}
                            type="text"
                            value={formData.fullName}
                            onChange={handleChange}
                            disabled={isSubmitting}
                        />
                        {errors.fullName && (
                            <p className="text-[11px] mt-0.5 text-red-500">{errors.fullName}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="email" className="text-[14px] text-gray-700 font-medium">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="email"
                            name="email"
                            placeholder="Enter Your Email ID"
                            className={`w-full px-4 py-3 border rounded-lg text-[14px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary h-[45px] transition-colors ${
                                errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                            }`}
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={isSubmitting}
                        />
                        {errors.email && (
                            <p className="text-[11px] mt-0.5 text-red-500">{errors.email}</p>
                        )}
                    </div>

                    {/* Mobile Number */}
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="mobileNumber" className="text-[14px] text-gray-700 font-medium">
                            Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="mobileNumber"
                            name="mobileNumber"
                            placeholder="Enter your mobile number"
                            maxLength="10"
                            className={`w-full px-4 py-3 border rounded-lg text-[14px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary h-[45px] transition-colors ${
                                errors.mobileNumber ? 'border-red-500 bg-red-50' : 'border-gray-300'
                            }`}
                            type="tel"
                            value={formData.mobileNumber}
                            onChange={handleChange}
                            disabled={isSubmitting}
                        />
                        {errors.mobileNumber && (
                            <p className="text-[11px] mt-0.5 text-red-500">{errors.mobileNumber}</p>
                        )}
                    </div>

                    {/* Query Type */}
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="queryType" className="text-[14px] text-gray-700 font-medium">
                            Type of Query <span className="text-red-500">*</span>
                        </label>
                        <select
                            id="queryType"
                            name="queryType"
                            className={`w-full px-4 py-3 border rounded-lg text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary h-[45px] transition-colors ${
                                errors.queryType ? 'border-red-500 bg-red-50' : 'border-gray-300'
                            }`}
                            value={formData.queryType}
                            onChange={handleChange}
                            disabled={isSubmitting}
                        >
                            <option value="">Select Query Type</option>
                            <option value="Loan Inquiry">Loan Inquiry</option>
                            <option value="Support">Support</option>
                            <option value="Feedback">Feedback</option>
                            <option value="Partnership">Partnership</option>
                            <option value="Other">Other</option>
                        </select>
                        {errors.queryType && (
                            <p className="text-[11px] mt-0.5 text-red-500">{errors.queryType}</p>
                        )}
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-[8px]">
                        <label htmlFor="message" className="text-[14px] text-gray-700 font-medium">
                            Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Enter Your Message"
                            maxLength="500"
                            rows="4"
                            className={`w-full px-4 py-3 border rounded-lg text-[14px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none transition-colors ${
                                errors.message ? 'border-red-500 bg-red-50' : 'border-gray-300'
                            }`}
                            value={formData.message}
                            onChange={handleChange}
                            disabled={isSubmitting}
                        ></textarea>
                        <div className="flex justify-between items-start mt-0.5">
                            <div className="flex-1">
                                {errors.message && (
                                    <p className="text-[11px] text-red-500">{errors.message}</p>
                                )}
                            </div>
                            <p className="text-[11px] ml-auto text-gray-500 font-medium">
                                {characterCount}/500 characters
                            </p>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex items-center justify-center w-full">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-primary text-white rounded-full px-4 py-[20px] text-[18px] font-semibold hover:bg-blue-700 transition-colors h-[63px] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Submitting...
                            </span>
                        ) : (
                            'Submit'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;