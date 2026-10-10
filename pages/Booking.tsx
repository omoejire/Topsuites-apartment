import React, { useState } from 'react';
import {
    Loader2,
    ShieldCheck,
    Check,
    Lock,
    AlertCircle,
    RefreshCw,
    Terminal
} from 'lucide-react';
import { SUITES, AWS_LAMBDA_URL } from '../constants';

const Booking: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [isCorsError, setIsCorsError] = useState(false);
    const [copied, setCopied] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        suite: SUITES[0].name,
        notes: ''
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const lambdaCodeFix = `// Ensure your Lambda returns these headers for API Gateway
return {
  statusCode: 200,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Amz-Date, Authorization, X-Api-Key, X-Amz-Security-Token"
  },
  body: JSON.stringify({ message: "Success" })
};`;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');
        setIsCorsError(false);

        try {
            if (!AWS_LAMBDA_URL) {
                throw new Error('AWS Endpoint configuration missing.');
            }

            // ✅ FIX: match Lambda expected schema { applicant: {...}, request: {...} }
            const payload = {
                applicant: {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone
                },
                request: {
                    suiteType: formData.suite,
                    viewingDate: formData.date,
                    message: formData.notes
                },
                submittedAt: new Date().toISOString()
            };

            const response = await fetch(AWS_LAMBDA_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                mode: 'cors',
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setStatus('success');
            } else {
                const errorText = await response.text();
                let errorData: any;
                try {
                    errorData = JSON.parse(errorText);
                } catch {
                    errorData = { message: errorText };
                }
                throw new Error(errorData.error || errorData.message || `API Error: ${response.status}`);
            }
        } catch (err: any) {
            console.error('Submission Error Details:', err);

            // Standard fetch errors for CORS are usually TypeErrors with message "Failed to fetch"
            if (err?.name === 'TypeError' || String(err?.message || '').includes('fetch')) {
                setIsCorsError(true);
                setErrorMessage(
                    "CORS Protocol Violation: The browser blocked the request because the API Gateway did not return the required security headers."
                );
            } else {
                setErrorMessage(err?.message || 'An unexpected error occurred during transmission.');
            }
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-navy-50 px-6 animate-fade-in py-20">
                <div className="text-center max-w-2xl bg-white p-12 md:p-24 shadow-2xl rounded-sm border-t-[12px] border-gold-500 relative overflow-hidden">
                    <div className="w-24 h-24 bg-navy-50 rounded-full flex items-center justify-center mx-auto mb-10 animate-scale-in">
                        <Check className="w-12 h-12 text-navy-900" />
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-serif text-navy-900 mb-4 sm:mb-6 uppercase tracking-tighter">
                        Inquiry Received
                    </h2>
                    <p className="text-navy-900/60 text-xl font-light mb-12 leading-relaxed">
                        Thank you, <span className="text-navy-900 font-bold">{formData.name}</span>. Your
                        details have been securely transmitted to the management desk.
                    </p>
                    <button
                        onClick={() => (window.location.href = '/')}
                        className="w-full bg-navy-900 text-white py-6 px-10 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-gold-500 transition-all duration-500"
                    >
                        Return to Residence
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-navy-50">
            <div className="lg:w-5/12 bg-navy-900 relative hidden lg:block overflow-hidden">
                <img
                    src="hero-4.jpg"
                    alt="Furnished TopSuites suite interior"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 scale-110 blur-[1px]"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://picsum.photos/1000/1500';
                    }}
                />
                <div className="absolute inset-0 p-24 flex flex-col justify-between z-10">
                    <div>
                        <div className="inline-block px-5 py-2 border border-gold-500/30 rounded-full mb-10">
                            <span className="text-gold-500 font-bold uppercase tracking-[0.5em] text-[9px]">
                                Submission Protocol
                            </span>
                        </div>
                        <h2 className="text-7xl font-serif text-white mb-10 leading-[0.9] tracking-tighter">
                            Initiate Your
                            <br />
                            <span className="italic text-gold-500">Residency.</span>
                        </h2>
                    </div>
                    <div className="flex items-center gap-4 text-white/40">
                        <Lock className="w-5 h-5 text-gold-500" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">
                            Secured API Gateway
                        </span>
                    </div>
                </div>
            </div>

            <div className="lg:w-7/12 pt-56 pb-24 px-8 md:px-32 flex flex-col justify-center animate-fade-in">
                <div className="max-w-xl w-full mx-auto">
                    {status === 'error' ? (
                        <div className="bg-red-50 border border-red-100 p-12 text-center rounded-sm animate-fade-in">
                            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-6" />
                            <h2 className="text-3xl font-serif text-navy-900 mb-4">
                                {isCorsError ? 'API Gateway Blocked' : 'Connection Error'}
                            </h2>
                            <p className="text-red-800/70 mb-8 font-light leading-relaxed">{errorMessage}</p>

                            {isCorsError && (
                                <div className="mt-8 text-left bg-white p-6 border border-red-200 shadow-sm overflow-hidden">
                                    <div className="flex items-center gap-2 mb-6 border-b border-navy-50 pb-4">
                                        <Terminal className="w-4 h-4 text-navy-900" />
                                        <span className="text-[10px] uppercase tracking-widest font-bold text-navy-900">
                                            API Gateway Resolution Guide
                                        </span>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <p className="text-[11px] font-bold text-navy-900">
                                                1. Enable CORS in API Gateway Console
                                            </p>
                                            <p className="text-[10px] text-navy-900/60 leading-relaxed font-light">
                                                Select your Route (e.g., <code className="bg-navy-50 px-1">/topsuites-booking-handler</code>),
                                                click <strong>CORS</strong>, then configure allowed origins, methods and headers.
                                            </p>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-[11px] font-bold text-navy-900">
                                                2. Deploy the API Stage (if Auto-Deploy is off)
                                            </p>
                                            <p className="text-[10px] text-navy-900/60 leading-relaxed font-light">
                                                If auto-deploy is disabled, you must click <span className="text-orange-600 font-bold">Deploy</span> to your
                                                stage (e.g., <code className="bg-navy-50 px-1">default</code>).
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-navy-50">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-[10px] uppercase tracking-widest font-bold text-navy-400">
                                                    Lambda Header Pattern
                                                </span>
                                                <button
                                                    onClick={() => copyToClipboard(lambdaCodeFix)}
                                                    className="text-[9px] text-gold-600 font-bold hover:underline"
                                                >
                                                    {copied ? 'Copied' : 'Copy'}
                                                </button>
                                            </div>
                                            <pre className="text-[9px] font-mono bg-navy-50 p-3 rounded-sm text-navy-900 overflow-x-auto">
                                                {lambdaCodeFix}
                                            </pre>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={() => setStatus('idle')}
                                className="mt-10 w-full bg-navy-900 text-white py-4 rounded-sm font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2"
                            >
                                <RefreshCw className="w-4 h-4" /> Reset and Retry
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="mb-12">
                                <p className="text-gold-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">
                                    Official Channel
                                </p>
                                <h1 className="text-4xl sm:text-5xl font-serif text-navy-900">Book Your Tour</h1>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">
                                        Full Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">
                                        Email Address
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">
                                        Phone Number
                                    </label>
                                    <input
                                        required
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">
                                        Preferred Date
                                    </label>
                                    <input
                                        required
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">
                                    Selected Suite
                                </label>
                                <select
                                    name="suite"
                                    value={formData.suite}
                                    onChange={handleChange}
                                    className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition"
                                >
                                    {SUITES.map((s) => (
                                        <option key={s.id} value={s.name}>
                                            {s.name} — {s.price} (10 mo) / {s.price12} (12 mo)
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">
                                    Message
                                </label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows={4}
                                    placeholder="Any specific requirements?"
                                    className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="w-full bg-navy-900 text-white py-6 px-10 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-gold-500 hover:text-navy-900 transition-all duration-500 shadow-2xl flex items-center justify-center gap-4"
                            >
                                {status === 'submitting' ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" /> Transmitting...
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck className="w-4 h-4" /> Confirm Transmission
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Booking;
