import React from 'react';
import Reveal from './Reveal';
import { FaWhatsapp, FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';
import './ContactSection.css';

const ContactSection = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <Reveal animation="fade-up">
                    <h2 className="section-title">Get In Touch</h2>
                </Reveal>
                <Reveal animation="fade-up" delay={0.2}>
                    <div className="contact-content glass-panel">
                        <p className="contact-text">
                            I'm currently open to new opportunities and networking.
                            Whether you have a question, a project in mind, or just want to connect, my inbox is always open!
                        </p>
                        <a href="mailto:mk.dani.wahid@mitrakerja.pertamina.com" className="btn btn-primary contact-btn">Say Hello</a>

                        <div className="social-links">
                            <a href="https://wa.me/6281336698432" target="_blank" rel="noreferrer" title="WhatsApp"><FaWhatsapp size={24} /></a>
                            <a href="https://instagram.com/i.am.daniaw" target="_blank" rel="noreferrer" title="Instagram"><FaInstagram size={24} /></a>
                            <a href="https://fb.me/daniabdulw" target="_blank" rel="noreferrer" title="Facebook"><FaFacebook size={24} /></a>
                            <a href="https://x.com/dani_aw16" target="_blank" rel="noreferrer" title="X (Twitter)"><FaTwitter size={24} /></a>
                            <a href="https://linkedin.com/in/daniabdulw" target="_blank" rel="noreferrer" title="LinkedIn"><FaLinkedin size={24} /></a>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default ContactSection;
