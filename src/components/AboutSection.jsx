import React from 'react';
import Reveal from './Reveal';
import './AboutSection.css';

const AboutSection = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <Reveal animation="slide-left" delay={0.1}>
                    <h2 className="section-title">About Me</h2>
                </Reveal>
                <div className="about-content">
                    <Reveal animation="fade-up" delay={0.2}>
                        <div className="about-text glass-panel">
                            <p>
                                Hello! My name is Dani and I enjoy creating things that live on the internet, as well as making sure the underlying infrastructure is robust and secure.
                            </p>
                            <p>
                                Currently, I work as a <strong>Network & Application Support</strong> at <strong>Departemen IT Pertamina Patra Niaga MOR V Jatimbalinus</strong>. My role involves a mix of network troubleshooting, infrastructure maintenance, and application support, ensuring that business operations run smoothly without technical hiccups.
                            </p>
                            <p>Here are a few technologies and skills I work with recently:</p>
                            <ul className="skills-list">
                                <li>Networking (Cisco, Mikrotik)</li>
                                <li>Windows/Linux Server Admin</li>
                                <li>Application Troubleshooting</li>
                                <li>IT Support & Helpdesk</li>
                                <li>Hardware Maintenance</li>
                                <li>System Monitoring</li>
                                <li>Radio Communication</li>
                                <li>PABX System</li>
                                <li>CCTV Management</li>
                                <li>Web Development</li>
                                <li>Multimedia</li>
                            </ul>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-up" delay={0.4}>
                        <div className="about-image-wrapper">
                            <div className="about-image glass-panel">
                                <div className="placeholder-image">
                                    <span>DA</span>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
