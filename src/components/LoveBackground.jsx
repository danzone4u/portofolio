import React from 'react';
import './LoveBackground.css';

const LoveBackground = () => {
    // Generate an array of random positions, sizes, and animation durations
    const loves = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        animationDuration: `${Math.random() * 15 + 10}s`, // 10s to 25s
        animationDelay: `${Math.random() * 10}s`,
        fontSize: `${Math.random() * 1.5 + 0.8}rem`, // 0.8rem to 2.3rem
    }));

    return (
        <div className="love-container">
            {loves.map((love) => (
                <div
                    key={love.id}
                    className="floating-love"
                    style={{
                        left: love.left,
                        animationDuration: love.animationDuration,
                        animationDelay: love.animationDelay,
                        fontSize: love.fontSize,
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
};

export default LoveBackground;
