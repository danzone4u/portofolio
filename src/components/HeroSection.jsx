import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-content">
                <p className="greeting animate-slide-in-left" style={{ animationDelay: '0.1s' }}>Hi, my name is</p>
                <h1 className="name animate-slide-in-left" style={{ animationDelay: '0.2s' }}>Dani Abdul Wahid.</h1>
                <h1 className="role animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
                    I support {' '}
                    <span style={{ color: 'var(--accent-color)' }}>
                        <Typewriter
                            words={['Networks.', 'Infrastructures.', 'Applications.', 'Multimedia.', 'Systems.']}
                            loop={0}
                            cursor
                            cursorStyle='_'
                            typeSpeed={70}
                            deleteSpeed={50}
                            delaySpeed={1500}
                        />
                    </span>
                </h1>
                <p className="description animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
                    I'm a Network & Application Support Specialist at IT Departement of PT Pertamina Patra Niaga MOR V Jatimbalinus.
                    I specialize in ensuring seamless connectivity, robust infrastructure, and reliable applications for optimum performance.
                </p>
                <div className="cta-buttons animate-slide-in-right" style={{ animationDelay: '0.5s' }}>
                    <a href="#contact" className="btn btn-primary">Get In Touch</a>
                    <a href="#projects" className="btn btn-outline">View My Work</a>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
