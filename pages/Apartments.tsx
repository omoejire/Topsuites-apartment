
import React, { useState } from 'react';
import { AppRoute, Suite } from '../types';
import { SUITES, SECURITY_DEPOSIT } from '../constants';
import { CheckCircle, ArrowRight } from 'lucide-react';

interface ApartmentsProps {
    onNavigate: (route: AppRoute) => void;
}

// Internal component to handle independent gallery state for each suite
const SuiteListing: React.FC<{ suite: Suite; index: number; onNavigate: (route: AppRoute) => void }> = ({ suite, index, onNavigate }) => {
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    return (
        <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 sm:gap-16 items-start`}>
            {/* Image Gallery Section */}
            <div className="lg:w-1/2 w-full flex flex-col-reverse md:flex-row gap-4">
                
                {/* Thumbnails (Left on Desktop, Bottom on Mobile) */}
                <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible">
                    {suite.images.map((img, idx) => (
                        <div 
                            key={idx}
                            onClick={() => setActiveImageIndex(idx)}
                            className={`w-20 h-20 md:w-24 md:h-24 flex-shrink-0 cursor-pointer rounded-sm overflow-hidden border-2 transition-all duration-300 ${activeImageIndex === idx ? 'border-gold-500 opacity-100 ring-1 ring-gold-500' : 'border-transparent opacity-60 hover:opacity-100'}`}
                        >
                            <img 
                                src={img} 
                                alt={`Thumbnail ${idx}`} 
                                className="w-full h-full object-cover" loading="lazy" decoding="async"
                                onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/100/100'; }}
                            />
                        </div>
                    ))}
                </div>

                {/* Main Active Image */}
                <div className="relative flex-grow group">
                    <div className="absolute -inset-2 bg-white z-0 transform rotate-1 group-hover:rotate-0 transition duration-500 shadow-sm border border-navy-100 rounded-sm"></div>
                    <div className="relative h-[260px] sm:h-[340px] md:h-[500px] w-full overflow-hidden shadow-lg z-10 rounded-sm">
                        <img 
                            src={suite.images[activeImageIndex]} 
                            alt={suite.name} 
                            className="w-full h-full object-cover transition-transform duration-500 ease-in-out" loading="lazy" decoding="async"
                            key={activeImageIndex} // Key forces re-render for animation
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/800/600'; }}
                        />
                        <div className="absolute bottom-0 left-0 bg-white px-5 sm:px-8 py-3 sm:py-4 shadow-md border-t border-r border-navy-50">
                                <span className="text-navy-900 font-serif font-bold text-xl block">{suite.price}</span>
                                <span className="text-slate-400 text-xs uppercase tracking-wider block">Per 10 Months</span>
                                <span className="text-navy-900 font-serif font-bold text-xl block mt-2">{suite.price12}</span>
                                <span className="text-slate-400 text-xs uppercase tracking-wider block">Per 12 Months</span>
                                <span className="text-slate-400 text-[10px] block mt-2">+ {SECURITY_DEPOSIT} refundable deposit</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="lg:w-1/2 pt-4">
                <span className="text-gold-600 font-bold text-xs uppercase tracking-widest mb-2 block">Available Now</span>
                <h2 className="text-3xl sm:text-4xl font-serif text-navy-900 mb-4 sm:mb-6">{suite.name}</h2>
                
                <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 sm:mb-8 text-xs sm:text-sm text-slate-500 font-mono border-b border-slate-200 pb-6 sm:pb-8">
                    <span>{suite.size}</span>
                    <span>•</span>
                    <span>Fully Furnished</span>
                    <span>•</span>
                    <span>Solar Power</span>
                </div>

                <p className="text-slate-600 mb-8 sm:mb-10 text-base sm:text-lg font-light leading-relaxed">
                    {suite.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-8 sm:mb-10">
                    {suite.amenities.map((item) => (
                        <div key={item} className="flex items-center gap-3 text-navy-800">
                            <CheckCircle className="w-4 h-4 text-gold-500 flex-shrink-0" />
                            <span className="text-sm font-medium">{item}</span>
                        </div>
                    ))}
                </div>

                <button 
                    onClick={() => onNavigate(AppRoute.BOOKING)}
                    className="group w-full sm:w-auto bg-navy-900 text-white px-8 sm:px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 inline-flex items-center justify-center gap-4 shadow-lg"
                >
                    Schedule Viewing
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </button>
            </div>
        </div>
    );
};

const Apartments: React.FC<ApartmentsProps> = ({ onNavigate }) => {
    return (
        <div className="bg-navy-50 min-h-screen py-16 sm:py-24">
            {/* Header */}
            <div className="container mx-auto px-6 mb-20">
                <h1 className="text-4xl sm:text-5xl font-serif font-medium text-navy-900 mb-4 sm:mb-6">The Collection</h1>
                <p className="text-slate-500 text-base sm:text-xl font-light max-w-2xl leading-relaxed">
                    Choose from our meticulously designed suites. Each space is crafted to provide privacy, comfort, and an optimal environment for success.
                </p>
            </div>

            <div className="container mx-auto px-6 space-y-20 sm:space-y-32">
                {SUITES.map((suite, index) => (
                    <SuiteListing key={suite.id} suite={suite} index={index} onNavigate={onNavigate} />
                ))}
            </div>
        </div>
    );
};

export default Apartments;