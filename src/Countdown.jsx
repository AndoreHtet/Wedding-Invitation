import { useEffect, useState } from 'react';

// Calculates the difference between now and the target date,
// broken down into days / hours / minutes / seconds.
function getTimeLeft(targetDate) {
    const total = targetDate.getTime() - new Date().getTime();

    if (total <= 0) {
        return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
        total,
        days: Math.floor(total / (1000 * 60 * 60 * 24)),
        hours: Math.floor((total / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((total / 1000 / 60) % 60),
        seconds: Math.floor((total / 1000) % 60),
    };
}

// A small box for one number + label, e.g. "05" over "Days"
function TimeBox({ value, label }) {
    return (
        <div className="flex flex-col items-center justify-center bg-sage-500 rounded-lg px-3 py-2 md:px-5 md:py-4 min-w-[64px] md:min-w-[88px] shadow-sm">
            <span className="font-habibi text-3xl md:text-5xl text-cream-100 leading-none">
                {String(value).padStart(2, '0')}
            </span>
            <span className="text-xs md:text-sm text-cream-100/80 mt-1">{label}</span>
        </div>
    );
}

// weddingDate: a JS Date for when the wedding happens.
const Countdown = ({ weddingDate }) => {
    const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(weddingDate));

    useEffect(() => {
        // Tick every second, recalculate remaining time.
        const timerId = setInterval(() => {
            setTimeLeft(getTimeLeft(weddingDate));
        }, 1000);

        // Cleanup: stop the timer when component unmounts,
        // otherwise it keeps running in the background (memory leak).
        return () => clearInterval(timerId);
    }, [weddingDate]);

    if (timeLeft.total <= 0) {
        return (
            <p className="font-habibi text-xl md:text-2xl text-sage-700 text-center">
                We are married! 🎉
            </p>
        );
    }

    return (
        <div className="flex items-center justify-center gap-3 md:gap-5">
            <TimeBox value={timeLeft.days} label="Days" />
            <TimeBox value={timeLeft.hours} label="Hours" />
            <TimeBox value={timeLeft.minutes} label="Minutes" />
            <TimeBox value={timeLeft.seconds} label="Seconds" />
        </div>
    );
};

export default Countdown;
