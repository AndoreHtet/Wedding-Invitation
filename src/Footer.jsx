import React from 'react';

// A simple horizontally-scrolling banner: "Aung & Yu ♥ Aung & Yu ♥ ..."
// We render the phrase twice back-to-back and animate it left by -50%,
// so it loops seamlessly forever (see .animate-marquee in App.css).
const Footer = () => {
    const phrase = 'Aung & Yu';

    return (
        <div className="bg-sage-500 border-t border-sage-600/40 overflow-hidden py-4">
            <div className="flex w-max animate-marquee">
                {[...Array(2)].map((_, groupIndex) => (
                    <div key={groupIndex} className="flex items-center shrink-0">
                        {[...Array(6)].map((_, i) => (
                            <span
                                key={i}
                                className="font-great-vibes text-2xl md:text-3xl text-cream-100/90 mx-4 md:mx-6 flex items-center gap-4 md:gap-6"
                            >
                                {phrase} <span className="text-gold-400">♥</span>
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Footer;
