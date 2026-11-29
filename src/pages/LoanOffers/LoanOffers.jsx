import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
const fmt = (n) =>
    Number(n) >= 100000
        ? `₹${(Number(n) / 100000).toFixed(n % 100000 === 0 ? 0 : 1)} L`
        : `₹${Number(n).toLocaleString('en-IN')}`;

const statusMeta = (status = '') => {
    const s = status.toLowerCase();
    if (s.includes('not started'))
        return { label: 'Apply Now', color: 'bg-primary text-white', dot: 'bg-yellow-400' };
    if (s.includes('started'))
        return { label: 'Continue', color: 'bg-green-600 text-white', dot: 'bg-green-400' };
    return { label: 'Apply', color: 'bg-primary text-white', dot: 'bg-gray-400' };
};

/* ─── Skeleton Card ───────────────────────────────────────────────────────── */
const SkeletonCard = () => (
    <div className="animate-pulse bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <div className="w-24 h-8 bg-gray-200 rounded-lg" />
            <div className="w-20 h-6 bg-gray-100 rounded-full" />
        </div>
        <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map(i => (
                <div key={i} className="flex flex-col gap-1">
                    <div className="w-16 h-3 bg-gray-100 rounded" />
                    <div className="w-24 h-4 bg-gray-200 rounded" />
                </div>
            ))}
        </div>
        <div className="w-full h-10 bg-gray-200 rounded-full" />
    </div>
);

/* ─── Offer Card ──────────────────────────────────────────────────────────── */
const OfferCard = ({ offer, index }) => {
    const { label, color, dot } = statusMeta(offer.status);
    const delayMs = index * 80;

    return (
        <div
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
            style={{
                animation: `fadeSlideUp 0.4s ease both`,
                animationDelay: `${delayMs}ms`
            }}
        >
            {/* Header row */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-50">
                <div className="flex items-center gap-3">
                    {offer.lenderLogo ? (
                        <img
                            src={offer.lenderLogo}
                            alt={offer.lenderName}
                            className="h-8 w-auto max-w-[100px] object-contain"
                            onError={(e) => { e.target.style.display = 'none'; }}
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                            {offer.lenderName?.charAt(0)}
                        </div>
                    )}
                    <span className="font-semibold text-gray-800 text-[14px]">{offer.lenderName}</span>
                </div>
                {/* Status badge */}
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full">
                    <span className={`w-1.5 h-1.5 rounded-full ${dot}`}></span>
                    {offer.status || 'Available'}
                </span>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-0 px-5 py-4">
                <div className="flex flex-col border-r border-gray-100 pr-3">
                    <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-1">Loan Amount</span>
                    <span className="text-[15px] font-bold text-gray-900">
                        {offer.offerAmountUpTo ? `Up to ${fmt(offer.offerAmountUpTo)}` : '—'}
                    </span>
                </div>
                <div className="flex flex-col border-r border-gray-100 px-3">
                    <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-1">Interest Rate</span>
                    <span className="text-[13px] font-semibold text-gray-800 leading-tight">
                        {offer.offerInterestRate || '—'}
                    </span>
                </div>
                <div className="flex flex-col pl-3">
                    <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-1">Tenure</span>
                    <span className="text-[13px] font-semibold text-gray-800 leading-tight">
                        {offer.offerTenure || '—'}
                    </span>
                </div>
            </div>

            {/* Processing fee */}
            {offer.offerProcessingFees && (
                <div className="px-5 pb-3">
                    <span className="text-[11px] text-gray-400">Processing Fee: </span>
                    <span className="text-[11px] text-gray-600 font-medium">{offer.offerProcessingFees}</span>
                </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 px-5 pb-5">
                <a
                    href={offer.offerLink || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 py-2.5 rounded-full text-center text-[14px] font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] ${color}`}
                >
                    {label}
                </a>
                {offer.kfs && (
                    <a
                        href={offer.kfs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full border border-gray-200 text-[13px] font-medium text-gray-600 hover:border-primary hover:text-primary transition-all duration-200 whitespace-nowrap"
                    >
                        View KFS
                    </a>
                )}
            </div>
        </div>
    );
};

/* ─── Empty State ─────────────────────────────────────────────────────────── */
const EmptyState = ({ isUnmatched }) => (
    <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
        <p className="text-gray-500 text-[14px] font-medium">
            {isUnmatched ? 'No unmatched offers at this time' : 'No offers found for your profile'}
        </p>
        <p className="text-gray-400 text-[12px] mt-1">
            {isUnmatched ? '' : 'Try improving your credit score or check back later'}
        </p>
    </div>
);

/* ─── Main Page ───────────────────────────────────────────────────────────── */
const LoanOffers = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const leadId = searchParams.get('leadId') || '';

    const [loading, setLoading]               = useState(true);
    const [offers, setOffers]                 = useState([]);
    const [unmatchedOffers, setUnmatchedOffers] = useState([]);
    const [error, setError]                   = useState('');
    const [isMock, setIsMock]                 = useState(false);
    const [activeTab, setActiveTab]           = useState('matched');

    const fontStyle = `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Montserrat', sans-serif; }

        @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;

    useEffect(() => {
        if (!leadId) {
            setError('No lead ID found. Please apply first.');
            setLoading(false);
            return;
        }
        fetchOffers();
    }, [leadId]);

    const fetchOffers = async () => {
        setLoading(true);
        setError('');
        try {
            const res  = await fetch(`http://localhost/web/get-offers.php?leadId=${leadId}`);
            const data = await res.json();

            if (data.success) {
                setOffers(data.offers || []);
                setUnmatchedOffers(data.unmatchedOffers || []);
                setIsMock(data.source === 'mock');
            } else {
                setError(data.message || 'Failed to fetch offers. Please try again.');
            }
        } catch (err) {
            console.error('Fetch offers error:', err);
            setError('Network error. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    const totalOffers = offers.length + unmatchedOffers.length;
    const displayedOffers = activeTab === 'matched' ? offers : unmatchedOffers;

    return (
        <>
            <style>{fontStyle}</style>

            <main className="min-h-screen bg-gray-50">

                {/* ── Top hero strip ── */}
                <div className="bg-primary text-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">

                        {/* Back button */}
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-1.5 text-white/70 hover:text-white text-[13px] mb-5 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Back to Application
                        </button>

                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                            <div>
                                <h1 className="text-[24px] sm:text-[28px] font-bold mb-1">
                                    Your Loan Offers
                                </h1>
                                <p className="text-white/70 text-[14px]">
                                    {loading
                                        ? 'Fetching personalised offers…'
                                        : error
                                            ? 'Could not load offers'
                                            : `${totalOffers} offer${totalOffers !== 1 ? 's' : ''} found for Lead #${leadId}`
                                    }
                                </p>
                            </div>

                            {/* Progress steps */}
                            <div className="flex items-center gap-2 text-[12px]">
                                <span className="flex items-center gap-1 text-white/50">
                                    <span className="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center text-[10px]">✓</span>
                                    Apply
                                </span>
                                <div className="w-8 h-px bg-white/30"></div>
                                <span className="flex items-center gap-1 text-white font-semibold">
                                    <span className="w-5 h-5 rounded-full bg-white text-primary flex items-center justify-center text-[10px] font-bold">2</span>
                                    Offers
                                </span>
                                <div className="w-8 h-px bg-white/30"></div>
                                <span className="flex items-center gap-1 text-white/50">
                                    <span className="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center text-[10px]">3</span>
                                    Disburse
                                </span>
                            </div>
                        </div>

                        {/* Mock data notice */}
                        {isMock && !loading && (
                            <div className="mt-4 flex items-center gap-2 bg-yellow-400/20 border border-yellow-300/40 rounded-xl px-4 py-2.5">
                                <svg className="w-4 h-4 text-yellow-200 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <p className="text-yellow-100 text-[12px]">
                                    Showing sample offers — live API unavailable. Data is for demonstration only.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── Body ── */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">

                    {/* Error state */}
                    {error && !loading && (
                        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center mb-6">
                            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
                                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p className="text-red-700 font-semibold text-[15px] mb-1">Something went wrong</p>
                            <p className="text-red-500 text-[13px] mb-4">{error}</p>
                            {!leadId ? (
                                <button
                                    onClick={() => navigate('/apply-now')}
                                    className="bg-primary text-white px-6 py-2.5 rounded-full text-[14px] font-semibold hover:bg-blue-700 transition-colors"
                                >
                                    Start Application
                                </button>
                            ) : (
                                <button
                                    onClick={fetchOffers}
                                    className="bg-primary text-white px-6 py-2.5 rounded-full text-[14px] font-semibold hover:bg-blue-700 transition-colors"
                                >
                                    Retry
                                </button>
                            )}
                        </div>
                    )}

                    {/* Tabs — only show if both lists have content or loading done */}
                    {!error && (loading || unmatchedOffers.length > 0 || offers.length > 0) && (
                        <div className="flex gap-1 mb-5 bg-white rounded-xl p-1 border border-gray-100 shadow-sm w-fit">
                            <button
                                onClick={() => setActiveTab('matched')}
                                className={`px-5 py-2 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
                                    activeTab === 'matched'
                                        ? 'bg-primary text-white shadow-sm'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                Matched Offers
                                {!loading && offers.length > 0 && (
                                    <span className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] ${activeTab === 'matched' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
                                        {offers.length}
                                    </span>
                                )}
                            </button>
                            <button
                                onClick={() => setActiveTab('unmatched')}
                                className={`px-5 py-2 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
                                    activeTab === 'unmatched'
                                        ? 'bg-primary text-white shadow-sm'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                Other Offers
                                {!loading && unmatchedOffers.length > 0 && (
                                    <span className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] ${activeTab === 'unmatched' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
                                        {unmatchedOffers.length}
                                    </span>
                                )}
                            </button>
                        </div>
                    )}

                    {/* Offer cards */}
                    {!error && (
                        <div className="flex flex-col gap-4">
                            {loading
                                ? [1, 2, 3].map(i => <SkeletonCard key={i} />)
                                : displayedOffers.length > 0
                                    ? displayedOffers.map((offer, i) => (
                                        <OfferCard key={offer.lenderId ?? i} offer={offer} index={i} />
                                    ))
                                    : <EmptyState isUnmatched={activeTab === 'unmatched'} />
                            }
                        </div>
                    )}

                    {/* Footer note */}
                    {!loading && !error && totalOffers > 0 && (
                        <p className="text-center text-gray-400 text-[11px] mt-8 leading-relaxed">
                            Interest rates and loan amounts are indicative. Final approval subject to lender's assessment.<br />
                            PaisaCred is a loan marketplace — we do not charge any fees.
                        </p>
                    )}
                </div>
            </main>

        </>
    );
};

export default LoanOffers;