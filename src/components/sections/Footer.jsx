import React from 'react';
import { ScrollReveal } from '../animations/ScrollReveal';

const Footer = () => {
    return (
        <footer className="footer" id="contact" style={{ padding: '160px 60px 80px', textAlign: 'center' }}>
            <div className="container">
                <ScrollReveal>
                    <h2 style={{ marginBottom: '20px', fontSize: 'clamp(36px, 5vw, 48px)' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Let's</span> <span style={{ color: '#fff' }}>Connect</span>
                    </h2>
                    <p style={{ fontSize: '20px', color: 'var(--text-secondary)', marginBottom: '48px', fontWeight: 400 }}>
                        Let's build something cool together!
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '80px' }}>
                        <a href="https://www.linkedin.com/in/arka-mukherjee-0180a425b/" className="btn-pill" style={{ backgroundColor: '#1A1A1A', color: '#fff', minWidth: '180px' }}>
                            Connect on Linkedin
                        </a>
                        <a href="mailto:arka.mukherjee@example.com" className="btn-pill" style={{ backgroundColor: '#1A1A1A', color: '#fff', minWidth: '180px' }}>
                            Send an Email
                        </a>
                        <a href="https://www.instagram.com/untaksi/" className="btn-pill" style={{ backgroundColor: '#1A1A1A', color: '#fff', minWidth: '180px' }}>
                            Instagram
                        </a>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '13px', fontWeight: 500 }}>
                        Last updated, Sept 2025
                    </p>
                </ScrollReveal>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                    .footer .btn-pill {
                        width: 100% !important;
                        max-width: 300px !important;
                    }
                }
            `}} />
        </footer>
    );
};

export default Footer;
