import React from 'react';
import { ScrollReveal } from '../animations/ScrollReveal';

const Hero = () => {
    return (
        <section className="hero-screen">
            <nav className="nav-container container">
                <div className="nav-name">Arka Mukherjee</div>
                <div className="nav-links">
                    <a href="#" className="nav-link">Work</a>
                    <a href="#" className="nav-link">About</a>
                    <a href="#" className="nav-link">Contact</a>
                </div>
            </nav>

            <div className="container hero-content">
                {/* Intro Block */}
                <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', marginTop: '20px' }}>
                    <ScrollReveal direction="right" delay={0}>
                        <img
                            src="/images/OCUTLDUkLBhD8HfrnwigMoA3gpU.jpeg"
                            alt="Arka"
                            style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                    </ScrollReveal>
                    <ScrollReveal direction="right" delay={0.1}>
                        <p className="intro-text">
                            I’m Arka, a software and AI engineer building automation systems, AI-native applications, and developer-facing tools. I focus on system design, execution reliability, and turning complex ideas into working infrastructure.
                        </p>
                    </ScrollReveal>
                </div>

                {/* Banner Block */}
                <ScrollReveal delay={0.2}>
                    <div style={{ position: 'relative', borderRadius: '4px', overflow: 'hidden', height: '38vh', minHeight: '300px' }}>
                        <img
                            src="/images/sUQN9ZSGjn0hS9Ri7pMnpG0nRU_3.png"
                            alt="Curious banner"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                </ScrollReveal>

                {/* Headline Block */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <ScrollReveal direction="up" delay={0.3}>
                        <h1 style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'baseline' }}>
                                <span>Engineer</span>
                                <span style={{ color: '#333333', fontWeight: 700 }}>and</span>
                            </div>
                            <span>Builder</span>
                        </h1>
                    </ScrollReveal>

                    {/* Meta/Footer Block */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px', opacity: 0.6, fontSize: '12px', fontWeight: 500 }}>
                        <ScrollReveal direction="up" delay={0.4}>
                            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                                <span>Hyderabad, India</span>
                                <span style={{ width: 'clamp(80px, 35vw, 420px)', height: '1px', background: '#222' }} />
                                <span>IST (UTC+05:30)</span>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal direction="up" delay={0.5}>
                            <div className="badge-work">
                                <div style={{ width: '6px', height: '6px', background: 'currentColor', borderRadius: '50%', boxShadow: '0 0 8px currentColor' }} />
                                OPEN TO WORK
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                    .hero-screen {
                        height: auto !important;
                        padding-bottom: 60px;
                    }
                    h1 {
                        font-size: 40px !important;
                        line-height: 1.1 !important;
                    }
                    div[style*="height: 32vh"] {
                        height: 180px !important;
                    }
                    div[style*="gap: 24px"] {
                        flex-direction: column;
                        gap: 8px !important;
                    }
                    span[style*="width: clamp"] {
                        display: none;
                    }
                }
            `}} />
        </section>
    );
};

export default Hero;
