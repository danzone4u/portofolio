import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const Reveal = ({ children, width = '100%', delay = 0, animation = 'fade-up' }) => {
    const { ref, inView } = useInView({
        // Trigger the animation once it is 10% visible
        threshold: 0.1,
        triggerOnce: true,
    });

    const getAnimationClass = () => {
        switch (animation) {
            case 'slide-left': return 'animate-slide-in-left';
            case 'slide-right': return 'animate-slide-in-right';
            case 'fade-up':
            default: return 'animate-fade-in';
        }
    };

    return (
        <div ref={ref} style={{ width, position: 'relative', overflow: 'hidden' }}>
            <div
                className={inView ? getAnimationClass() : ''}
                style={{
                    opacity: inView ? 1 : 0,
                    animationDelay: `${delay}s`,
                    animationFillMode: 'forwards'
                }}
            >
                {children}
            </div>
        </div>
    );
};

export default Reveal;
