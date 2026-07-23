import { useEffect, useRef, useState } from 'react';

// Wrap any content with <FadeInSection> and it will fade + slide up
// into view the first time it scrolls into the viewport.
// Usage: <FadeInSection><section>...</section></FadeInSection>
const FadeInSection = ({ children, className = '' }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Only need to animate once, so stop observing.
                    observer.disconnect();
                }
            },
            { threshold: 0.15 } // fire when ~15% of the element is visible
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`}
        >
            {children}
        </div>
    );
};

export default FadeInSection;
