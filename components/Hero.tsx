import React, { useEffect, useState } from 'react';
import { AppRoute } from '../types';

interface HeroProps {
    onCtaClick: (route: AppRoute) => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
    const images = [
        'hero-1.jpg',
        'hero-2.jpg',
        'hero-3.jpg',
        'hero-4.jpg'
    ];
    
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 8000); 
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="relative h-[80svh] sm:h-[85vh] min-h-[520px] sm:min-h-[600px] w-full overflow-hidden bg-navy-50">
            {/* Background Images with Ken Burns Effect */}
            {images.map((img, index) => (
                <div 
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-2000 ease-in-out ${
                        index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    {/* Lighter overlay for brighter visuals (Bloom Style) */}
                    <div className="absolute inset-0 bg-navy-900/30 z-10" /> 
                    <img 
                        src={img} 
                        alt="Top Suites Interior" 
                        className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${
                             index === currentImageIndex ? 'scale-110' : 'scale-100'
                        }`}
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/1920/1080'; }}
                    />
                </div>
            ))}

            {/* Content */}
            <div className="relative z-20 h-full container mx-auto px-6 flex flex-col justify-center">
                <div className="animate-fade-in-up max-w-4xl">
                    
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-0.5 w-12 bg-gold-500"></div>
                        <h2 className="text-gold-400 font-bold tracking-[0.2em] uppercase text-xs sm:text-sm bg-navy-900/70 backdrop-blur-sm px-3 py-1.5">
                            NYSC Corper Accommodation · Abeokuta
                        </h2>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium text-white mb-6 sm:mb-8 leading-[1.1] drop-shadow-lg">
                        Home for NYSC Corpers<br/>
                        <span className="text-slate-100">Serving in Abeokuta.</span>
                    </h1>

                    <p className="text-white text-base sm:text-lg md:text-xl mb-8 sm:mb-12 max-w-xl font-light leading-relaxed border-l-2 border-gold-500 pl-4 sm:pl-6 drop-shadow-md">
                        Posted to Ogun State for your service year? TopSuites offers secure, furnished suites in Oluwo Onikolobo, Abeokuta South, with solar backup, borehole water and 24/7 gated security. Built for corps members and young professionals.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-6">
                        <button 
                            onClick={() => onCtaClick(AppRoute.APARTMENTS)}
                            className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-gold-500 text-navy-900 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-navy-900 transition-all duration-300 shadow-lg"
                        >
                            Explore Suites
                        </button>
                        
                        <button 
                             onClick={() => onCtaClick(AppRoute.BOOKING)}
                            className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-white/20 backdrop-blur-md border border-white/40 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-navy-900 transition-all duration-300"
                        >
                            Book a Viewing
                        </button>
                    </div>

                    <button
                        onClick={() => onCtaClick(AppRoute.NYSC_GUIDE)}
                        className="mt-6 text-white/90 text-sm underline underline-offset-4 decoration-gold-500 hover:text-gold-400 transition drop-shadow-md"
                    >
                        New corper? Read our Abeokuta accommodation guide →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;