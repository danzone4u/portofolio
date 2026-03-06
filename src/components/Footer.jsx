import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <p>Designed & Built with ❤️</p>
                    <p className="copyright">© {new Date().getFullYear()} Dani Abdul Wahid</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
