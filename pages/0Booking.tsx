
import React, { useState } from 'react';
import { ArrowRight, Loader2, Calendar, ShieldCheck, Mail, MapPin, Check, User, Lock, AlertCircle, RefreshCw, Settings, ExternalLink } from 'lucide-react';
import { SUITES, CONTACT_EMAIL, AWS_LAMBDA_URL } from '../constants';

const Booking: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [isInfrastructureError, setIsInfrastructureError] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        suite: SUITES[0].name,
        notes: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');
        setIsInfrastructureError(false);

        try {
            const endpoint = AWS_LAMBDA_URL;

            if (!endpoint) {
                throw new Error("AWS Infrastructure URL is missing in constants.ts");
            }

            const payload = {
                source: "TopSuites Web Portal",
                timestamp: new Date().toISOString(),
                applicant: {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone
                },
                request: {
                    viewingDate: formData.date,
                    suiteType: formData.suite,
                    message: formData.notes
                }
            };

            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                mode: 'cors', // Explicitly require CORS
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                await new Promise(r => setTimeout(r, 1500));
                setStatus('success');
            } else {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `Server responded with status ${response.status}`);
            }
        } catch (err: any) {
            console.error("Submission Error:", err);
            
            // "Failed to fetch" is the standard browser error for CORS/Network failures
            if (err.message === "Failed to fetch" || err.name === "TypeError") {
                setIsInfrastructureError(true);
                setErrorMessage("CORS Blocked: The connection was refused by the AWS server. The server needs to be configured to allow requests from this website.");
            } else {
                setErrorMessage(err.message || "An unexpected error occurred during transmission.");
            }
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-navy-50 px-6 animate-fade-in py-20">
                <div className="text-center max-w-2xl bg-white p-12 md:p-24 shadow-2xl rounded-sm border-t-[12px] border-gold-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <img src="logo.png" alt="Logo" className="w-32 h-32 object-contain" />
                    </div>

                    <div className="w-24 h-24 bg-navy-50 rounded-full flex items-center justify-center mx-auto mb-10 animate-scale-in">
                        <Check className="w-12 h-12 text-navy-900" />
                    </div>
                    
                    <h2 className="text-5xl font-serif text-navy-900 mb-6 tracking-tighter uppercase text-balance">Application Sent</h2>
                    <p className="text-navy-900/60 text-xl font-light mb-12 leading-relaxed text-balance">
                        Thank you, <span className="text-navy-900 font-bold">{formData.name}</span>. Your residency profile has been securely routed to TopSuites Management. We will review your inquiry shortly.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 text-left">
                        <div className="bg-navy-50 p-6 rounded-sm border border-navy-100 flex flex-col gap-1">
                            <span className="text-[10px] uppercase tracking-widest text-navy-400 font-bold flex items-center gap-2">
                                <User className="w-3 h-3 text-gold-500" /> Applicant
                            </span>
                            <span className="text-navy-900 font-serif text-lg">{formData.name}</span>
                        </div>
                        <div className="bg-navy-50 p-6 rounded-sm border border-navy-100 flex flex-col gap-1">
                            <span className="text-[10px] uppercase tracking-widest text-navy-400 font-bold flex items-center gap-2">
                                <Calendar className="w-3 h-3 text-gold-500" /> Viewing Date
                            </span>
                            <span className="text-navy-900 font-serif text-lg">{formData.date}</span>
                        </div>
                    </div>

                    <button 
                        onClick={() => window.location.href = '/'}
                        className="w-full bg-navy-900 text-white py-6 px-10 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-gold-500 hover:text-navy-900 transition-all duration-500 shadow-2xl"
                    >
                        Back to Residences
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-navy-50">
            {/* Sidebar Branding */}
            <div className="lg:w-5/12 bg-navy-900 relative hidden lg:block overflow-hidden">
                <img 
                    src="hero-4.jpg" 
                    alt="Interior" 
                    className="absolute inset-0 w-full h-full object-cover opacity-20 scale-110 blur-[1px]"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/1000/1500'; }}
                />
                <div className="absolute inset-0 p-24 flex flex-col justify-between z-10 bg-gradient-to-br from-navy-900/40 via-transparent to-navy-900/20">
                    <div>
                         <div className="inline-block px-5 py-2 border border-gold-500/30 rounded-full mb-10 bg-white/5 backdrop-blur-sm">
                            <span className="text-gold-500 font-bold uppercase tracking-[0.5em] text-[9px]">Submission Protocol</span>
                         </div>
                         <h2 className="text-7xl font-serif text-white mb-10 leading-[0.9] tracking-tighter text-balance">Initiate Your<br/><span className="italic text-gold-500">Residency.</span></h2>
                         <div className="w-24 h-1 bg-gold-500"></div>
                    </div>
                    <div className="space-y-16 text-white/40">
                         <div className="flex items-center gap-4">
                            <Lock className="w-5 h-5 text-gold-500" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">AWS Secure Transmission</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* Main Form Area */}
            <div className="lg:w-7/12 pt-56 pb-24 px-8 md:px-32 flex flex-col justify-center animate-fade-in relative">
                <div className="max-w-xl w-full mx-auto">
                    {status === 'error' ? (
                        <div className="bg-red-50 border border-red-100 p-12 text-center mb-10 rounded-sm animate-fade-in">
                            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-6" />
                            <h2 className="text-3xl font-serif text-navy-900 mb-4">{isInfrastructureError ? 'CORS Configuration Required' : 'Transmission Error'}</h2>
                            <p className="text-red-800/70 mb-8 font-light leading-relaxed text-balance">
                                {errorMessage}
                            </p>
                            
                            <div className="flex flex-col gap-4 items-center">
                                <button 
                                    onClick={() => setStatus('idle')}
                                    className="w-full bg-navy-900 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 shadow-lg hover:bg-navy-800 transition"
                                >
                                    <RefreshCw className="w-4 h-4" /> Reset Form & Retry
                                </button>
                            </div>

                            {isInfrastructureError && (
                                <div className="mt-12 p-8 bg-white border border-red-200 rounded-sm text-left shadow-sm">
                                    <div className="flex items-center gap-3 mb-6">
                                        <Settings className="w-5 h-5 text-navy-900" />
                                        <p className="text-[10px] uppercase tracking-widest text-navy-900 font-bold">AWS Console Checklist</p>
                                    </div>
                                    
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <p className="text-[11px] font-bold text-navy-900">1. Enable CORS in Lambda Function URL</p>
                                            <p className="text-[10px] text-navy-900/60 leading-relaxed font-light">
                                                Go to <span className="font-bold">Configuration &rarr; Function URL</span>. <br/>
                                                Check <span className="italic">"Configure cross-origin resource sharing (CORS)"</span> and set: <br/>
                                                <span className="font-mono bg-navy-50 px-1">Allow-Origin: *</span> <br/>
                                                <span className="font-mono bg-navy-50 px-1">Allow-Methods: POST</span> <br/>
                                                <span className="font-mono bg-navy-50 px-1">Allow-Headers: content-type</span>
                                            </p>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-[11px] font-bold text-navy-900">2. Verify the Orange 'Deploy' Button</p>
                                            <p className="text-[10px] text-navy-900/60 leading-relaxed font-light">
                                                If using API Gateway, you must click <span className="font-bold text-orange-600">Deploy API</span> in the 'Routes' or 'Stages' section after every change.
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-navy-50">
                                            <p className="text-[9px] uppercase tracking-widest text-navy-400 font-bold mb-2">Current Endpoint</p>
                                            <code className="text-[9px] font-mono break-all text-navy-900 block p-2 bg-navy-50/50">{AWS_LAMBDA_URL}</code>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="mb-12">
                                <p className="text-gold-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">Reservation Request</p>
                                <h1 className="text-5xl font-serif text-navy-900 mb-6">Schedule Viewing</h1>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">Full Name</label>
                                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">Email Address</label>
                                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">Phone Number</label>
                                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">Preferred Date</label>
                                    <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">Selected Suite</label>
                                <select name="suite" value={formData.suite} onChange={handleChange} className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition">
                                    {SUITES.map(s => <option key={s.id} value={s.name}>{s.name} - {s.price}</option>)}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-navy-400">Additional Notes</label>
                                <textarea name="notes" value={formData.notes} onChange={handleChange} rows={4} className="w-full bg-white border border-navy-100 p-4 focus:border-gold-500 outline-none transition resize-none"></textarea>
                            </div>

                            <button 
                                type="submit" 
                                disabled={status === 'submitting'}
                                className="w-full bg-navy-900 text-white py-6 px-10 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-gold-500 hover:text-navy-900 transition-all duration-500 shadow-2xl flex items-center justify-center gap-4"
                            >
                                {status === 'submitting' ? <><Loader2 className="w-4 h-4 animate-spin" /> Transmitting...</> : <><ShieldCheck className="w-4 h-4" /> Secure Submission</>}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Booking;
